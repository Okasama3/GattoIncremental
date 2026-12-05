import type {GameState} from '../../types/game';
import {generate,pps} from '../economy/purrs';
export function advance(state:GameState,deltaMs:number):GameState{const delta=Number.isFinite(deltaMs)?Math.max(0,deltaMs):0;return generate({...state,elapsedMs:state.elapsedMs+delta},pps(state).mul(delta/1000));}
export function startClock(tick:(delta:number)=>void,interval:number){let last=performance.now();const id=setInterval(()=>{const now=performance.now();tick(now-last);last=now;},interval);return ()=>clearInterval(id);}
