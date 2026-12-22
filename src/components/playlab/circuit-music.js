// Original D-major theme. Campus-style bell overtones, electric piano,
// syncopated bass and a light breakbeat. Schedule ahead of the render loop.
export function score(ctx,url='./audio/music/sky-lobby.mp3'){
 // Play the rendered 32-bar theme on the audio thread. The original
 // synthesizer doubles as a fallback for an unavailable recording.
 let recording,preparing,loop,offset=0,began=0
 function prepare(){
  if(preparing)return preparing
  preparing=fetch(url).then(response=>{
   if(!response.ok)throw Error('Theme unavailable')
   return response.arrayBuffer()
  }).then(bytes=>ctx.decodeAudioData(bytes)).then(buffer=>{recording=buffer}).catch(()=>{})
  return preparing
 }
 const mix=.30
 const beat=60/118,noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
 const data=noise.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 const bars=[[38,57,61,64,66],[33,57,59,61,64],[35,57,59,62,66],[31,55,59,62,66],
  [40,55,59,62,66],[42,57,61,64,69],[31,59,62,66,69],[33,57,59,62,64]]
 const hook=[[69,73,76,78],[76,73,71,69],[71,74,78,81],[78,76,74,71],
  [71,74,76,78],[76,73,69,73],[74,78,81,83],[81,76,74,73]]
 let bus,timer,next,step=0
 function voice(t,hz,len,vol,kind='sine',end=0,attack=.008,destination=bus){
  const source=kind==='noise'?ctx.createBufferSource():ctx.createOscillator(),gain=ctx.createGain()
  let tone=source
  if(kind==='noise'){
   source.buffer=noise;tone=ctx.createBiquadFilter();tone.type='bandpass';tone.Q.value=.68;source.connect(tone)
  }else source.type=kind
  tone.frequency.setValueAtTime(hz,t)
  if(end)tone.frequency.exponentialRampToValueAtTime(end,t+len*.75)
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(vol,t+attack)
  gain.gain.exponentialRampToValueAtTime(.00001,t+len)
  tone.connect(gain).connect(destination);source.start(t);source.stop(t+len+.01)
 }
 const hz=m=>440*2**((m-69)/12)
 function bell(t,n,v){
  voice(t,hz(n),1.15,v);voice(t,hz(n)*2,.45,v*.26)
  voice(t+beat*.75,hz(n),.7,v*.24)
 }
 function schedule(){
  if(next<ctx.currentTime)next=ctx.currentTime+.02
  while(next<ctx.currentTime+1.65){
   const t=next,bar=step>>4,i=step%16,part=bar>>3
   const index=(bar+(part===2?4:0))%8,chord=bars[index]
   if(i===0||i===10)for(const note of chord.slice(1))voice(t,hz(note),i===0?2.5:1.35,i===0?.028:.018,'sine',0,.039)
   if([0,3,6,8,11,14].includes(i))voice(t,hz(chord[0]+(i===6||i===14?12:0)),.42,.088,'triangle')
   if(i===0||i===8||i===6&&part!==2||i===14&&bar%2===1)voice(t,122,.31,.15,'sine',41,.003)
   if(i===4||i===12){voice(t,200,.15,.049,'sine',155);voice(t,2400,.23,.061,'noise',1380)}
   if(i%2===0||part===3&&i===15)voice(t,8000,i%4===2?.12:.065,i%4===2?.034:.016,'noise')
   const k=[2,5,9,12].indexOf(i)
   if(k>=0&&(part===1||part===3||bar%2===1&&k<3))bell(t,hook[index][k],.041)
   if(part===3&&i===15)bell(t,hook[index][2],.024)
   next+=beat/4;step=(step+1)%512
  }
 }
 function stop(){
  clearInterval(timer)
  if(!bus)return
  if(loop){
   const source=loop
   offset=(offset+ctx.currentTime-began)%recording.duration
   source.onended=()=>source.disconnect()
   source.stop(ctx.currentTime+.16)
   loop=null
  }
  const old=bus
  old.gain.cancelScheduledValues(ctx.currentTime)
  old.gain.setTargetAtTime(0,ctx.currentTime,.025);bus=null
  setTimeout(()=>old.disconnect(),200)
 }
 function start(win=false){
  stop();bus=ctx.createGain();bus.gain.value=mix;bus.connect(ctx.destination)
  next=ctx.currentTime+.035
  if(win){[62,66,69,74,78,81].forEach((n,i)=>bell(next+i*.095,n,.064));return}
  const output=bus
  function play(){
   if(output!==bus||ctx.state==='closed')return
   if(!recording){next=ctx.currentTime+.035;schedule();timer=setInterval(schedule,95);return}
   loop=ctx.createBufferSource()
   loop.buffer=recording;loop.loop=true
   loop.connect(bus)
   began=ctx.currentTime
   bus.gain.setValueAtTime(0,began)
   bus.gain.linearRampToValueAtTime(mix,began+.04)
   loop.start(began,offset)
  }
  if(recording)play()
  else Promise.resolve(prepare()).then(play)
 }
 // Lower only the music bus during a transient. Engine and nitro share
 // the independent effects output and keep their original level.
 function duck(){
  if(!bus)return
  const t=ctx.currentTime,volume=bus.gain
  volume.cancelScheduledValues(t)
  volume.setTargetAtTime(.16,t,.018)
  volume.setTargetAtTime(mix,t+.36,.24)
 }
 function whoosh(output){
  voice(ctx.currentTime,510,.92,.54,'noise',4100,.09,output)
 }
 return {start,stop,prepare,duck,whoosh,reset(){stop();offset=step=0}}
}
