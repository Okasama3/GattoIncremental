export type GameEvent = {type:'tick';deltaMs:number}|{type:'saved';at:number};
const listeners=new Set<(event:GameEvent)=>void>();
export function subscribe(fn:(event:GameEvent)=>void){listeners.add(fn);return ()=>{listeners.delete(fn);};}
export function emit(event:GameEvent){for(const fn of listeners)fn(event);}