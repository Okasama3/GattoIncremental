import {audioConfig as c} from '../../config/audio';
export function purrEnd(now:number){return now+c.holdSeconds+c.releaseSeconds;}
export function purrRate(random:number){return 1+(Math.max(0,Math.min(1,random))*2-1)*c.pitchVariation;}
