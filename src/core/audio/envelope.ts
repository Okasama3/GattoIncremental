import {audioConfig as c} from '../../config/audio';
export function purrEnd(now:number){return now+c.inactivityTimeoutMs/1000;}
export function purrGain(now:number,lastPet:number){return c.volume*Math.max(0,Math.min(1,1-(now-lastPet)/(c.fadeOutMs/1000)));}
