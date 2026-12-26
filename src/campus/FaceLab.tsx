import { useEffect, useRef, useState } from 'react';
import { Camera, ImagePlus } from 'lucide-react';
import { frontCamera, stopCamera } from './frontCamera';
import { estimateFace } from './facePreset';
import { naturalFace, type FaceStyle } from './visitor';
import './faceLab.css';

type Props = {
  initial?: FaceStyle;
  preview: (style?: FaceStyle) => void;
  finish: (style?: FaceStyle) => void;
};
export function FaceLab({ initial, preview, finish }: Props) {
  const [draft, setDraft] = useState(initial ?? naturalFace);
  const [note, setNote] = useState('用正面單人照試配臉型和眼距。照片只在裝置上分析，不儲存。');
  const [mode, setMode] = useState<'edit' | 'camera' | 'busy' | 'starting'>('edit');
  const video = useRef<HTMLVideoElement>(null),
    file = useRef<HTMLInputElement>(null);
  const request = useRef({ revision: 0 });
  const original = useRef({ initial, preview });
  const applied = useRef(false);
  useEffect(() => {
    const v = video.current;
    const start = original.current;
    const active = request.current;
    return () => {
      active.revision++;
      stopCamera(v);
      if (!applied.current) start.preview(start.initial);
    };
  }, []);
  function update(patch: Partial<FaceStyle>) {
    const next = { ...draft, ...patch };
    setDraft(next);
    preview(next);
  }
  async function start() {
    const rev = ++request.current.revision;
    setMode('starting');
    try {
      const stream = await frontCamera();
      const v = video.current;
      if (!v || rev !== request.current.revision) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      v.srcObject = stream;
      await v.play();
      if (rev === request.current.revision) setMode('camera');
    } catch {
      if (rev !== request.current.revision) return;
      stopCamera(video.current);
      setMode('edit');
      setNote('無法開啟鏡頭，可以選照片或手動調整。');
    }
  }
  async function analyse(input: File | HTMLVideoElement) {
    const rev = ++request.current.revision;
    setMode('busy');
    const frame = document.createElement('canvas');
    let bitmap: ImageBitmap | undefined;
    try {
      const source =
        input instanceof File
          ? (bitmap = await createImageBitmap(input, { imageOrientation: 'from-image' }))
          : input;
      if (rev !== request.current.revision) return;
      const w = source instanceof HTMLVideoElement ? source.videoWidth : source.width;
      const h = source instanceof HTMLVideoElement ? source.videoHeight : source.height;
      const fit = Math.min(1, 960 / Math.max(w, h));
      frame.width = Math.round(w * fit);
      frame.height = Math.round(h * fit);
      frame
        .getContext('2d', { willReadFrequently: true })!
        .drawImage(source, 0, 0, frame.width, frame.height);
      stopCamera(video.current);
      bitmap?.close();
      bitmap = undefined;
      const result = await estimateFace(frame);
      if (rev !== request.current.revision) return;
      if ('error' in result) setNote(result.error);
      else {
        update(result.suggestion);
        setNote('已按照片試配，眼鏡可自行選擇。套用後只保留到重新整理。');
      }
    } catch {
      if (rev === request.current.revision) setNote('無法分析這張照片，請換張照片或手動調整。');
    } finally {
      bitmap?.close();
      frame.width = frame.height = 0;
      if (rev === request.current.revision) {
        stopCamera(video.current);
        setMode('edit');
      }
    }
  }
  function close(save: boolean) {
    applied.current = save;
    finish(save ? draft : undefined);
  }
  const camera = mode === 'camera' || mode === 'starting';
  return (
    <div className="cp-face-lab">
      <video ref={video} hidden={!camera} autoPlay muted playsInline aria-label="自拍預覽" />
      <p role="status">
        <strong>實驗版 · </strong>
        {mode === 'busy'
          ? '正在裝置上分析，第一次使用需要載入辨識工具…'
          : mode === 'starting'
            ? '正在開啟鏡頭…'
            : camera
              ? '請正對鏡頭，讓整張臉入鏡。'
              : note}
      </p>
      <input
        hidden
        ref={file}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        aria-label="選擇正面照"
        onChange={(e) => {
          const photo = e.target.files?.[0];
          e.target.value = '';
          if (photo) void analyse(photo);
        }}
      />
      {camera ? (
        <div>
          <button
            onClick={() => {
              request.current.revision++;
              stopCamera(video.current);
              setMode('edit');
            }}
          >
            關閉鏡頭
          </button>
          <button
            className="hot"
            disabled={mode !== 'camera'}
            onClick={() => video.current && void analyse(video.current)}
          >
            拍照試配
          </button>
        </div>
      ) : (
        <>
          <div>
            <button disabled={mode === 'busy'} onClick={() => file.current?.click()}>
              <ImagePlus />
              選照片
            </button>
            <button disabled={mode === 'busy'} onClick={start}>
              <Camera />
              自拍
            </button>
          </div>
          <fieldset disabled={mode === 'busy'}>
            <label>
              臉型
              <select
                aria-label="臉型"
                value={draft.shape}
                onChange={(e) => update({ shape: e.target.value as FaceStyle['shape'] })}
              >
                <option value="round">圓潤</option>
                <option value="natural">自然</option>
                <option value="long">修長</option>
              </select>
            </label>
            <label>
              眼距
              <select
                aria-label="眼距"
                value={draft.eyes}
                onChange={(e) => update({ eyes: e.target.value as FaceStyle['eyes'] })}
              >
                <option value="narrow">較近</option>
                <option value="natural">自然</option>
                <option value="wide">較寬</option>
              </select>
            </label>
            <label>
              眼鏡
              <select
                aria-label="眼鏡"
                value={draft.glasses ? 'on' : 'off'}
                onChange={(e) => update({ glasses: e.target.value === 'on' })}
              >
                <option value="off">不戴</option>
                <option value="on">黑框</option>
              </select>
            </label>
          </fieldset>
          <div>
            <button onClick={() => close(false)}>取消</button>
            <button className="hot" disabled={mode === 'busy'} onClick={() => close(true)}>
              套用造型
            </button>
          </div>
        </>
      )}
    </div>
  );
}
