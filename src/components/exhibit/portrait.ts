type Vision = typeof import('@mediapipe/tasks-vision');

// Run the classic browser bundle in its own document. This limits the detector's
// network access (including diagnostic logging) without changing the site's CSP.
export async function detectPortraits(frame: HTMLCanvasElement) {
  const container = document.createElement('iframe');
  container.hidden = true;
  container.title = '本機照片辨識';
  document.body.appendChild(container);
  try {
    const doc = container.contentDocument!;
    const policy = doc.createElement('meta');
    policy.httpEquiv = 'Content-Security-Policy';
    policy.content = "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; connect-src 'self'";
    doc.head.append(policy);
    const script = doc.createElement('script');
    const base = new URL(import.meta.env.BASE_URL + 'exhibit/vision', location.href).href;
    script.src = base + '/vision_bundle.js';
    await new Promise<void>((resolve, reject) => {
      script.onload = () => resolve();
      script.onerror = () => reject(Error('Vision bundle unavailable'));
      doc.head.append(script);
    });
    const { FaceDetector, FilesetResolver } = (container.contentWindow as Window & { Vision: Vision }).Vision;
    const detector = await FaceDetector.createFromOptions(await FilesetResolver.forVisionTasks(base), {
      baseOptions: { modelAssetPath: base + '/face-detector.tflite' },
      runningMode: 'IMAGE',
      minDetectionConfidence: 0.55,
    });
    try {
      const local = doc.createElement('canvas');
      local.width = frame.width;
      local.height = frame.height;
      local.getContext('2d')!.drawImage(frame, 0, 0);
      return structuredClone(detector.detect(local).detections);
    } finally {
      detector.close();
    }
  } finally {
    container.remove();
  }
}

export async function portraitCrop(frame: HTMLCanvasElement) {
  const maxSize = Math.min(frame.width, frame.height);
  try {
    const faces = (await detectPortraits(frame))
      .map((d) => d.boundingBox)
      .filter(Boolean)
      .sort((a, b) => b!.width * b!.height - a!.width * a!.height);
    const face = faces[0];
    if (face) {
      const size = Math.min(maxSize, Math.max(face.width * 2.4, face.height * 2.35));
      return {
        x: Math.max(0, Math.min(frame.width - size, face.originX + face.width / 2 - size / 2)),
        y: Math.max(0, Math.min(frame.height - size, face.originY + face.height * 0.65 - size / 2)),
        size,
        detected: true,
      };
    }
  } catch {
    /* Manual framing remains available when detection is unsupported. */
  }
  return { x: (frame.width - maxSize) / 2, y: (frame.height - maxSize) / 2, size: maxSize, detected: false };
}
