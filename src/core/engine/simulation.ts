export interface SimulationContext { random:()=>number; elapsedMs:number }
export function seededRandom(seed:number){let state=seed>>>0;return ()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296;};}
export function simulate<T>(initial:T, durationMs:number, stepMs:number, transition:(state:T,deltaMs:number,context:SimulationContext)=>T, seed=1):T {
 if(!Number.isFinite(durationMs)||durationMs<0||!Number.isFinite(stepMs)||stepMs<=0||Math.ceil(durationMs/stepMs)>10_000_000)throw new RangeError('Invalid simulation duration or step count');
 let state=initial;const random=seededRandom(seed);let elapsedMs=0;
 while(elapsedMs<durationMs){const delta=Math.min(stepMs,durationMs-elapsedMs);if(elapsedMs+delta===elapsedMs)throw new RangeError('Simulation cannot advance');state=transition(state,delta,{random,elapsedMs});elapsedMs+=delta;}
 return state;
}