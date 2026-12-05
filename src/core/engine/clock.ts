import type {GameState} from '../../types/game';
import {generate,pps} from '../economy/purrs';
import {evaluateAchievements,evaluateTransition} from '../achievements/achievements';
export function advance(state:GameState,deltaMs:number):GameState{const delta=Number.isFinite(deltaMs)?Math.max(0,deltaMs):0;const ready=evaluateAchievements(state);return evaluateTransition(ready,generate({...ready,elapsedMs:ready.elapsedMs+delta},pps(ready).mul(delta/1000)),'tick');}
export function startClock(tick:(delta:number)=>void,interval:number){let last=performance.now();const id=setInterval(()=>{const now=performance.now();tick(now-last);last=now;},interval);return ()=>clearInterval(id);}
