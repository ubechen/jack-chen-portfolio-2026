import { useEffect, useRef, useState } from 'react';
import { Camera } from 'lucide-react';
import { PhotoDownload } from './PhotoDownload';
import { exhibits } from '../components/exhibit/data';

import type { Backdrop } from './engine';
export function Postcard({
  capture,
  stamps: visited,
  name,
}: {
  capture: (loc: Backdrop, selfie: boolean) => string;
  stamps: string[];
  name: string;
}) {
  const [stamps, select] = useState(visited);
  const [scene, changeScene] = useState<Backdrop>('gate');
  const [busy, setBusy] = useState(false);
  const [photo, setPhoto] = useState(''),
    [active, setActive] = useState(false),
    [error, setError] = useState('');
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const player = video.current;
    return () => {
      (player?.srcObject as MediaStream)?.getTracks().forEach((t) => t.stop());
    };
  }, []);
  async function start() {
    setBusy(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: false,
      });
      if (!video.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      video.current.srcObject = stream;
      await video.current.play();
      setActive(true);
      setError('');
    } catch {
      stop();
      setError('未開啟相機，仍可使用虛擬人物合照。');
    } finally {
      setBusy(false);
    }
  }
  function stop() {
    const v = video.current;
    if (!v) return;
    (v.srcObject as MediaStream)?.getTracks().forEach((t) => t.stop());
    v.srcObject = null;
    setActive(false);
  }
  async function compose(selfie: boolean) {
    setBusy(true);
    setError('');
    try {
      const c = document.createElement('canvas');
      c.width = 1600;
      c.height = 1160;
      const g = c.getContext('2d')!,
        img = new Image();
      img.src = capture(scene, selfie);
      await img.decode();
      g.fillStyle = '#fff9ef';
      g.fillRect(0, 0, 1600, 1160);
      const ratio = Math.max(1600 / img.width, 827 / img.height);
      g.save();
      g.beginPath();
      g.rect(0, 0, 1600, 827);
      g.clip();
      g.drawImage(
        img,
        (1600 - img.width * ratio) / 2,
        (827 - img.height * ratio) / 2,
        img.width * ratio,
        img.height * ratio,
      );
      g.restore();
      const v = video.current;
      if (selfie && v) {
        const size = Math.min(v.videoHeight, v.videoWidth);
        g.beginPath();
        g.arc(1280, 546, 219, 0, 2 * Math.PI);
        g.fill();
        g.save();
        g.beginPath();
        g.arc(1280, 546, 208, 0, 2 * Math.PI);
        g.clip();
        g.translate(1488, 338);
        g.scale(-1, 1);
        g.drawImage(v, (v.videoWidth - size) / 2, (v.videoHeight - size) / 2, size, size, 0, 0, 416, 416);
        g.restore();
      }
      stop();
      g.fillStyle = '#132f4d';
      g.font = 'bold 48px Poppins, sans-serif';
      g.fillText((name.trim() ? name.trim() + '，' : '') + '謝謝你來參觀 Jack 的展場', 62, 920, 1230);
      g.font = '30px Poppins, sans-serif';
      g.fillText(new Date().toLocaleDateString('zh-TW') + '   ·   taiyun.design', 64, 982);
      const labels = stamps
        .map((id) => exhibits.find((e) => e.id === id)?.title.split(' 模')[0] ?? '')
        .filter(Boolean);
      g.save();
      g.font = '600 24px Poppins, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const widths = labels.map((label) => Math.ceil(g.measureText(label).width) + 40);
      const gap = 14;
      const rowWidth = widths.reduce((sum, w) => sum + w + gap, -gap);
      g.translate(64, 1067);
      // Reserve a clear margin for the QR code even with all seven projects.
      const scale = rowWidth > 1220 ? 1220 / rowWidth : 1;
      g.scale(scale, scale);
      labels.forEach((label, i) => {
        const w = widths[i];
        g.beginPath();
        g.roundRect(0, -30, w, 60, 30);
        g.fillStyle = '#edeef0';
        g.fill();
        g.fillStyle = '#202328';
        g.fillText(label, w / 2, 2);
        g.translate(w + gap, 0);
      });
      g.restore();
      const { default: qr } = await import('qrcode');
      const code = new Image();
      code.src = await qr.toDataURL('https://taiyun.design', {
        width: 224,
        margin: 2,
        color: { dark: '#132f4d', light: '#fff9ef' },
      });
      await code.decode();
      g.drawImage(code, 1333, 873, 224, 224);
      setPhoto(c.toDataURL('image/png'));
    } catch {
      stop();
      setError('製卡未完成，請再試一次。');
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      {photo ? (
        <img src={photo} alt="園區紀念卡" />
      ) : (
        <>
          <h3>和 Jack 在哪裡合照？</h3>
          <div className="cp-row">
            {Object.entries({ gate: '入口拱門', lab: 'AI 實驗室', cafe: '咖啡庭院' }).map(([k, v]) => (
              <button key={k} aria-pressed={scene === k} onClick={() => changeScene(k as Backdrop)}>
                {v}
              </button>
            ))}
          </div>
          <h3>選擇紀念章</h3>
          <p>已勾選參觀過的展品。調整卡面不會改變參觀紀錄。</p>
          <div className="cp-seals">
            {exhibits.map((e) => (
              <label key={e.id}>
                <input
                  type="checkbox"
                  checked={stamps.includes(e.id)}
                  onChange={(ev) =>
                    select(ev.target.checked ? [...stamps, e.id] : stamps.filter((i) => i !== e.id))
                  }
                />
                {e.title.split(' 模')[0]}
              </label>
            ))}
          </div>
          <p>使用虛擬人物，或開啟前鏡頭自拍。照片只在瀏覽器處理。</p>
        </>
      )}
      <video ref={video} playsInline muted hidden={!active} style={{ transform: 'scaleX(-1)' }} />
      {error && <p role="alert">{error}</p>}
      <div className="cp-row">
        {photo ? (
          <>
            <button onClick={() => setPhoto('')}>重新製作</button>
            <PhotoDownload type="Postcard" photo={photo} />
          </>
        ) : (
          <>
            <button disabled={busy} onClick={() => compose(false)}>
              虛擬人物合照
            </button>
            <button className="hot" disabled={busy} onClick={() => (active ? compose(true) : start())}>
              <Camera />
              {active ? '拍照' : '同意並開啟前鏡頭'}
            </button>
          </>
        )}
      </div>
    </>
  );
}
