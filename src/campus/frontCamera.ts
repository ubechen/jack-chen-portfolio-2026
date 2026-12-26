export function frontCamera() {
  return navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
}

export function stopCamera(video: HTMLVideoElement | null) {
  if (!video) return;
  (video.srcObject as MediaStream | null)?.getTracks().forEach((track) => track.stop());
  video.srcObject = null;
}
