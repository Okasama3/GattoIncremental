import {useEffect,useRef,useState} from 'react';
import {advanceAnimation,initialAnimation,nextAnimationAt,reactToPet,visualState} from '../core/cats/animation';
export function useCatAnimation(lastPet:number|null){
 const [frame,setFrame]=useState(()=>{const now=performance.now();return {state:initialAnimation(now,Math.random),now};});
 const ref=useRef(frame.state);
 const [reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)');const change=()=>setReduced(media.matches);media.addEventListener('change',change);return()=>media.removeEventListener('change',change);},[]);
 useEffect(()=>{let timer:ReturnType<typeof setTimeout>;let stopped=false;function update(){if(stopped)return;const now=performance.now();if(lastPet!==null&&ref.current.lastPet!==lastPet)ref.current=reactToPet(ref.current,lastPet,true);ref.current=advanceAnimation(ref.current,now,Math.random);setFrame({state:ref.current,now});timer=setTimeout(update,Math.max(1,Math.ceil(nextAnimationAt(ref.current,now)-now)));}update();return()=>{stopped=true;clearTimeout(timer);};},[lastPet]);
 return visualState(frame.state,frame.now,reduced);
}
