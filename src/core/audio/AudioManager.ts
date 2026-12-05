import {audioConfig as c} from '../../config/audio';
import {synthesizePurr} from './purr';
import {purrEnd,purrRate} from './envelope';
export class AudioManager {
 private context:AudioContext|null=null;
 private buffer:AudioBuffer|null=null;
 private voice:AudioBufferSourceNode|null=null;
 private gain:GainNode|null=null;
 private muted=false;
 private timer:ReturnType<typeof setTimeout>|null=null;
 private clearTimer(){if(this.timer!==null){clearTimeout(this.timer);this.timer=null;}}
 setMuted(muted:boolean){this.muted=muted;if(muted)this.stop();}
 pet(){if(this.muted)return;try{
  const ctx=this.context??(this.context=new AudioContext());
  if(ctx.state==='suspended')void ctx.resume().catch(()=>this.stop());
  if(!this.buffer){const data=synthesizePurr(c.sampleRate,c.loopSeconds);this.buffer=ctx.createBuffer(1,data.length,c.sampleRate);this.buffer.getChannelData(0).set(data);}
  const now=ctx.currentTime;
  if(!this.voice){
   const voice=ctx.createBufferSource(), gain=ctx.createGain();voice.buffer=this.buffer;voice.loop=true;voice.playbackRate.value=purrRate(Math.random());gain.gain.value=0;
   voice.connect(gain);gain.connect(ctx.destination);voice.start();this.voice=voice;this.gain=gain;
  }
  const gain=this.gain!.gain;
  if(typeof gain.cancelAndHoldAtTime==='function')gain.cancelAndHoldAtTime(now);else{const value=gain.value;gain.cancelScheduledValues(now);gain.setValueAtTime(value,now);}
  gain.linearRampToValueAtTime(c.volume,now+c.attackSeconds);
  gain.setValueAtTime(c.volume,now+c.holdSeconds);
  gain.linearRampToValueAtTime(0,purrEnd(now));
  this.clearTimer();this.timer=setTimeout(()=>this.stop(),Math.ceil((c.holdSeconds+c.releaseSeconds)*1000)+20);
 }catch{this.stop();}}
 stop(){this.clearTimer();if(this.voice){try{this.voice.stop();}catch{/* already stopped */}this.voice.disconnect();this.voice=null;}this.gain?.disconnect();this.gain=null;}
 dispose(){this.stop();const ctx=this.context;this.context=null;this.buffer=null;if(ctx)void ctx.close().catch(()=>{});}
}
export const purrAudio=new AudioManager();
