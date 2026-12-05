import {audioConfig} from './audio';
export const cats=[{id:'cozy-standard',name:'Cozy Standard'},{id:'sleepy-purrer',name:'Sleepy Purrer'},{id:'curious-gremlin',name:'Curious Gremlin'}] as const;
export type CatId=typeof cats[number]['id'];
export const catTiming={breathMs:2400,blinkMin:3000,blinkMax:7000,blinkDurationMin:100,blinkDurationMax:150,tailMin:4000,tailMax:8000,petMs:350,purrCycleMs:600,purrMs:Math.round((audioConfig.holdSeconds+audioConfig.releaseSeconds)*1000)} as const;
export const catLayers=['tail-idle','tail-raised','body','head-ears','eyes-idle','eyes-blink','eyes-petted','muzzle','collar','purr-effect'] as const;
