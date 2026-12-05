import {prestigeSkin} from '../../config/achievements';
export const prestigeLayers=['tail-idle','tail-raised','body','head-mane','eyes-idle','eyes-blink','eyes-petted','collar','purr-effect'] as const;
export type PrestigeLayer=typeof prestigeLayers[number];
export const prestigeCanvas={width:560,height:360,idleMs:3600} as const;
export function isPrestige(id:string){return id===prestigeSkin;}
export function prestigeVisibleLayers(visual:{tail:string;eyes:string;effect:boolean}):PrestigeLayer[]{return [visual.tail==='tail-raised'?'tail-raised':'tail-idle','body','head-mane',visual.eyes==='eyes-petted'?'eyes-petted':visual.eyes==='eyes-blink'?'eyes-blink':'eyes-idle','collar',...(visual.effect?['purr-effect' as const]:[])];}
