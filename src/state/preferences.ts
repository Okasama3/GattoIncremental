import {create} from 'zustand';
export const AUDIO_KEY='gatto.audio.muted';
export function readMuted(storage:Pick<Storage,'getItem'>):boolean{try{return storage.getItem(AUDIO_KEY)==='true';}catch{return false;}}
export function writeMuted(storage:Pick<Storage,'setItem'>,muted:boolean){try{storage.setItem(AUDIO_KEY,String(muted));}catch{/* preference remains in memory */}}
export const usePreferences=create<{muted:boolean;toggle:()=>void}>((set,get)=>({muted:typeof localStorage!=='undefined'&&readMuted(localStorage),toggle:()=>{const muted=!get().muted;set({muted});if(typeof localStorage!=='undefined')writeMuted(localStorage,muted);}}));
