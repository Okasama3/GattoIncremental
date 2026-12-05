import {audioConfig as c,purrFiles} from '../../config/audio';
import type {CatId} from '../../config/cats';
import {synthesizePurr} from './purr';
import {purrEnd} from './envelope';
export class AudioManager {
 private context:AudioContext|null=null;
 private buffer:AudioBuffer|null=null;
 private loading:Promise<AudioBuffer|null>|null=null;
 private voice:AudioBufferSourceNode|null=null;
 private gain:GainNode|null=null;
 private muted=false;
 private selected:CatId='cozy-standard';
 private lastPet=-Infinity;
 private timer:ReturnType<typeof setTimeout>|null=null;
 private generation=0;
 private clearTimer(){if(this.timer!==null){clearTimeout(this.timer);this.timer=null;}}
 select(cat:CatId){if(cat!==this.selected){this.stop();this.selected=cat;this.buffer=null;this.loading=null;this.generation++;}void this.preload();}
 private async preload(){if(this.buffer||this.loading)return;const generation=this.generation;const file=purrFiles[this.selected];this.loading=(async()=>{try{const response=await fetch(import.meta.env.BASE_URL+'assets/audio/'+file);if(!response.ok)return null;const bytes=await response.arrayBuffer();if(generation!==this.generation)return null;const ctx=this.context??(this.context=new AudioContext());const result=await ctx.decodeAudioData(bytes);if(generation===this.generation)this.buffer=result;return result;}catch{return null;}})();await this.loading;}
 setMuted(muted:boolean){this.muted=muted;if(muted)this.stop();}
 pet(){if(this.muted)return;try{
 const ctx=this.context??(this.context=new AudioContext());const now=ctx.currentTime;
 if(ctx.state==='suspended')void ctx.resume().catch(()=>this.stop());
 this.lastPet=now;
 if(!this.voice){
 const voice=ctx.createBufferSource(), gain=ctx.createGain();
 if(this.buffer)voice.buffer=this.buffer;else{const data=synthesizePurr(22050,2);const fallback=ctx.createBuffer(1,data.length,22050);fallback.getChannelData(0).set(data);voice.buffer=fallback;void this.preload();}
 voice.loop=true;voice.playbackRate.value=1;gain.gain.value=0;voice.connect(gain);gain.connect(ctx.destination);voice.start();this.voice=voice;this.gain=gain;
 }
 const gain=this.gain!.gain;
 if(typeof gain.cancelAndHoldAtTime==='function')gain.cancelAndHoldAtTime(now);else{const value=gain.value;gain.cancelScheduledValues(now);gain.setValueAtTime(value,now);}
 gain.linearRampToValueAtTime(c.volume,now+c.fadeInMs/1000);
 gain.linearRampToValueAtTime(0,purrEnd(now));
 this.clearTimer();this.timer=setTimeout(()=>this.expire(),c.inactivityTimeoutMs);
 }catch{this.stop();}}
 private expire(){const ctx=this.context;if(!ctx)return;const remaining=(purrEnd(this.lastPet)-ctx.currentTime)*1000;if(remaining>1){this.timer=setTimeout(()=>this.expire(),Math.ceil(remaining));return;}this.stop();}
 stop(){this.clearTimer();this.lastPet=-Infinity;if(this.voice){try{this.voice.stop();}catch{/* already stopped */}this.voice.disconnect();this.voice=null;}this.gain?.disconnect();this.gain=null;}
 dispose(){this.stop();this.generation++;const ctx=this.context;this.context=null;this.buffer=null;this.loading=null;if(ctx)void ctx.close().catch(()=>{});}
}
export const purrAudio=new AudioManager();
