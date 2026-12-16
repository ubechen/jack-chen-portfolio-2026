import { Download } from 'lucide-react';

type PhotoType = 'Postcard' | 'Selfie';

function filename(type: PhotoType) {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `Jack's-Product-Campus-${type}_${now.getFullYear()}${month}${day}.png`;
}

export function PhotoDownload({ type, photo }: { type: PhotoType; photo: string }) {
  return (
    <a
      className="hot"
      href={photo}
      download={filename(type)}
      onClick={(event) => {
        // The preview can stay open past local midnight.
        event.currentTarget.download = filename(type);
      }}
    >
      <Download />
      {type === 'Selfie' ? '儲存自拍' : '下載紀念卡'}
    </a>
  );
}
