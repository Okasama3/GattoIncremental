import {cats} from '../../config/cats';
export function selectCat(random:()=>number=Math.random){const n=random();return cats[Math.min(cats.length-1,Math.max(0,Math.floor((Number.isFinite(n)?n:0)*cats.length)))];}
