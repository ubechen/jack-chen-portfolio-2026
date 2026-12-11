/** Loaded only after the visitor asks to take a photo; pixels remain in this browser. */
export async function portraitCrop(frame: HTMLCanvasElement) {
  const maxSize=Math.min(frame.width,frame.height);
  try {
    const {FaceDetector,FilesetResolver}=await import('@mediapipe/tasks-vision');
    const detector=await FaceDetector.createFromOptions(await FilesetResolver.forVisionTasks(`${import.meta.env.BASE_URL}exhibit/vision`),{baseOptions:{modelAssetPath:`${import.meta.env.BASE_URL}exhibit/vision/face-detector.tflite`},runningMode:'IMAGE',minDetectionConfidence:.55});
    try {
      const faces=detector.detect(frame).detections.map(d=>d.boundingBox).filter(Boolean).sort((a,b)=>b!.width*b!.height-a!.width*a!.height);
      const face=faces[0];
      if(face){const size=Math.min(maxSize,Math.max(face.width*2.4,face.height*2.35));return {x:Math.max(0,Math.min(frame.width-size,face.originX+face.width/2-size/2)),y:Math.max(0,Math.min(frame.height-size,face.originY+face.height*.65-size/2)),size,detected:true};}
    } finally {detector.close();}
  } catch { /* Manual framing remains available when detection is unsupported. */ }
  return {x:(frame.width-maxSize)/2,y:(frame.height-maxSize)/2,size:maxSize,detected:false};
}
