import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Camera, ImagePlus, Trash2, UserRoundPlus } from 'lucide-react';
import { frontCamera, stopCamera } from './frontCamera';
import { PhotoDownload } from './PhotoDownload';
import './selfie.css';

function canvas(w: number, h = w) {
  const el = document.createElement('canvas');
  el.width = w;
  el.height = h;
  return el.getContext('2d')!;
}
async function load(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

async function composite(photo: string, portrait: string) {
  const [scene, badge] = await Promise.all([load(photo), load(portrait)]);
  const ctx = canvas(scene.width, scene.height);
  ctx.drawImage(scene, 0, 0);
  const r = scene.width * 0.125,
    x = r + scene.width * 0.04,
    y = scene.height - x;
  ctx.fillStyle = '#fffdf6';
  ctx.shadowBlur = 12;
  ctx.shadowColor = '#12284555';
  ctx.beginPath();
  ctx.arc(x, y, r + 7, 0, 2 * Math.PI);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 2 * Math.PI);
  ctx.clip();
  ctx.drawImage(badge, x - r, y - r, r * 2, r * 2);
  return ctx.canvas.toDataURL();
}

function PortraitPicker({ onDone, shutter }: { onDone: (portrait?: string) => void; shutter: () => void }) {
  const video = useRef<HTMLVideoElement>(null),
    file = useRef<HTMLInputElement>(null);
  const token = useRef(0);
  const [mode, setMode] = useState<'choose' | 'loading' | 'camera' | 'crop'>('choose');
  const [error, setError] = useState('');
  const [source, setSource] = useState<HTMLCanvasElement>();
  const crop = useRef<HTMLCanvasElement>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState([0, 0]);
  const drag = useRef<number[]>();
  function reset(message = '') {
    token.current++;
    stopCamera(video.current);
    setSource(undefined);
    setOffset([0, 0]);
    setZoom(1);
    setError(message);
    setMode('choose');
  }
  useEffect(() => {
    function hide() {
      if (document.hidden && (mode === 'camera' || mode === 'loading')) reset();
    }
    document.addEventListener('visibilitychange', hide);
    return () => {
      document.removeEventListener('visibilitychange', hide);
    };
  }, [mode]);
  useEffect(() => {
    const player = video.current;
    return () => {
      token.current++;
      stopCamera(player);
    };
  }, []);
  async function start() {
    setMode('loading');
    setError('');
    const id = ++token.current;
    try {
      const stream = await frontCamera();
      const v = video.current;
      if (!v || id !== token.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      v.srcObject = stream;
      await v.play();
      if (id === token.current) setMode('camera');
    } catch {
      if (id === token.current) reset('無法開啟相機。可以選擇照片，或取消後儲存虛擬自拍。');
    }
  }
  function prepare(input: HTMLVideoElement | HTMLImageElement) {
    const mirror = input instanceof HTMLVideoElement;
    const w = mirror ? input.videoWidth : input.naturalWidth,
      h = mirror ? input.videoHeight : input.naturalHeight;
    if (!w || !h) {
      reset('無法讀取影像，請再試一次。');
      return;
    }
    const scale = Math.min(1, 2048 / Math.max(w, h));
    const ctx = canvas(Math.round(w * scale), Math.round(h * scale));
    if (mirror) {
      ctx.translate(ctx.canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(input, 0, 0, ctx.canvas.width, ctx.canvas.height);
    stopCamera(video.current);
    setSource(ctx.canvas);
    setMode('crop');
    if (mirror) shutter();
  }
  async function choose(image?: File) {
    if (!image) return;
    const id = ++token.current;
    setMode('loading');
    setError('');
    const url = URL.createObjectURL(image);
    try {
      const img = await load(url);
      if (id === token.current) prepare(img);
    } catch {
      if (id === token.current) reset('這張照片無法讀取，請改用 JPG 或 PNG。');
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  useEffect(() => {
    if (!source || !crop.current) return;
    const ctx = crop.current.getContext('2d')!;
    const scale = (480 * zoom) / Math.min(source.width, source.height);
    const pos = (length: number, i: number) =>
      Math.min(0, Math.max(480 - length, (480 - length) / 2 + offset[i]));
    ctx.fillStyle = '#fffdf6';
    ctx.fillRect(0, 0, 480, 480);
    ctx.drawImage(
      source,
      pos(source.width * scale, 0),
      pos(source.height * scale, 1),
      source.width * scale,
      source.height * scale,
    );
  }, [source, zoom, offset]);
  return (
    <div className="cp-portrait">
      <video ref={video} hidden={mode !== 'camera'} playsInline muted />
      {mode === 'choose' && (
        <>
          <p>加入圓形頭像，保留園區和虛擬角色。照片只在這台裝置合成。</p>
          <input
            hidden
            ref={file}
            type="file"
            accept="image/*"
            aria-label="選擇頭像檔案"
            onChange={(e) => {
              void choose(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
          <button className="hot" onClick={start}>
            <Camera />
            開啟前鏡頭
          </button>
          <button onClick={() => file.current?.click()}>
            <ImagePlus />
            選擇照片
          </button>
        </>
      )}
      {mode === 'loading' && <p role="status">正在準備影像…</p>}
      {mode === 'camera' && (
        <button className="hot" onClick={() => prepare(video.current!)}>
          <Camera />
          拍攝
        </button>
      )}
      {mode === 'crop' && (
        <>
          <canvas
            width={480}
            height={480}
            ref={crop}
            aria-label="拖曳調整頭像"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = [e.clientX, e.clientY, ...offset];
            }}
            onLostPointerCapture={() => (drag.current = undefined)}
            onPointerMove={(e) => {
              if (!drag.current || !source) return;
              const [x, y, a, b] = drag.current;
              const ratio = 480 / e.currentTarget.clientWidth;
              const limit = (n: number, d: number) => Math.max(-d, Math.min(d, n));
              const k = zoom / Math.min(source.width, source.height);
              setOffset([
                limit(a + (e.clientX - x) * ratio, 240 * (k * source.width - 1)),
                limit(b + (e.clientY - y) * ratio, 240 * (k * source.height - 1)),
              ]);
            }}
          />
          <label>
            拖曳調整位置或縮放
            <input
              type="range"
              min={1}
              max={3}
              step={0.05}
              value={zoom}
              onChange={(e) => setZoom(+e.target.value)}
            />
          </label>
          <button onClick={() => reset()}>重新選擇</button>
          <button className="hot" onClick={() => onDone(crop.current!.toDataURL())}>
            套用頭像
          </button>
        </>
      )}
      {error && <p role="alert">{error}</p>}
      <button onClick={() => onDone()}>取消</button>
    </div>
  );
}

export function SelfieEditor({
  photo,
  alt,
  initial,
  close,
  shutter,
  children,
}: {
  photo: string;
  alt: string;
  initial: string;
  close: () => void;
  shutter: () => void;
  children: (portrait: string) => ReactNode;
}) {
  const [portrait, setPortrait] = useState(initial);
  const [merged, setMerged] = useState('');
  const [editing, edit] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (!portrait) return;
    let active = true;
    composite(photo, portrait)
      .then((image) => {
        if (active) setMerged(image);
      })
      .catch(() => {
        if (active) {
          setPortrait('');
          setError(true);
        }
      });
    return () => {
      active = false;
    };
  }, [photo, portrait]);
  if (editing)
    return (
      <PortraitPicker
        shutter={shutter}
        onDone={(badge) => {
          if (badge) {
            setError(false);
            setMerged('');
            setPortrait(badge);
          }
          edit(false);
        }}
      />
    );
  return (
    <>
      <img className="cp-selfie" src={(portrait && merged) || photo} alt={alt} />
      {children(portrait)}
      <div className="cp-portrait cp-portrait-actions">
        <button onClick={() => edit(true)}>
          <UserRoundPlus />
          {portrait ? '更換我的照片' : '加入我的照片'}
        </button>
        {portrait && (
          <button
            onClick={() => {
              setPortrait('');
              setMerged('');
            }}
          >
            <Trash2 />
            移除
          </button>
        )}
        {error && <p role="alert">合成失敗，請再選一次照片。</p>}
      </div>
      <div className="cp-row">
        <button onClick={close}>回園區</button>
        {portrait && !merged ? (
          <span role="status">合成中…</span>
        ) : (
          <PhotoDownload type="Selfie" photo={portrait ? merged : photo} />
        )}
      </div>
    </>
  );
}
