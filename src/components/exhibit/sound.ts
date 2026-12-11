type Cue = 'step' | 'arrival' | 'photo' | 'coffee' | 'cycle' | 'select';
let context: AudioContext | undefined;
let enabled = false;
export function enableSound(value: boolean) { enabled = value; if(value){ context ??= new AudioContext(); void context.resume(); } }
export function playSound(cue: Cue) {
  if(!enabled || !context || context.state !== 'running') return;
  if (cue === 'photo') {
    // Two short mechanical transients: shutter release, then mirror return.
    const audio=context;
    [0,.075].forEach((delay,index)=>{
      const duration=index?.055:.035,buffer=audio.createBuffer(1,Math.ceil(audio.sampleRate*duration),audio.sampleRate),samples=buffer.getChannelData(0);
      for(let i=0;i<samples.length;i++)samples[i]=(Math.random()*2-1)*Math.exp(-i/samples.length*5);
      const source=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain();
      source.buffer=buffer;filter.type='bandpass';filter.frequency.value=index?1800:3200;filter.Q.value=.7;gain.gain.value=index?.24:.32;
      source.connect(filter);filter.connect(gain);gain.connect(audio.destination);source.onended=()=>{source.disconnect();filter.disconnect();gain.disconnect();};source.start(audio.currentTime+delay);
    });
    return;
  }
  const notes: Record<Cue, number[]> = { step: [100], arrival: [523,659,784], photo: [1200,180], coffee:[220,330,440], cycle:[880,1174], select:[660] };
  notes[cue].forEach((frequency,i)=>{const oscillator=context!.createOscillator(), gain=context!.createGain(), start=context!.currentTime+i*.09;oscillator.type=cue==='step'?'triangle':'sine';oscillator.frequency.setValueAtTime(frequency,start);gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(cue==='step'?.025:.055,start+.008);gain.gain.exponentialRampToValueAtTime(.0001,start+.13);oscillator.connect(gain);gain.connect(context!.destination);oscillator.start(start);oscillator.stop(start+.15);});
}
