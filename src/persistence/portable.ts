import {cats,type CatId} from '../config/cats';
import {selectCat} from '../core/cats/selection';
import type {GameState} from '../types/game';
import {migrate} from './save';
import {normalizeRewards} from '../core/achievements/achievements';
export const portableSaveVersion=6 as const;
export interface PortableSave {version:typeof portableSaveVersion;savedAt:number;catId:CatId;game:GameState}
export const maxSaveBytes=262144;
export function makeSave(game:GameState,catId:CatId,savedAt=Date.now()):PortableSave{const g=normalizeRewards(game);return {version:portableSaveVersion,savedAt,catId,game:{...g,toyLevels:{...g.toyLevels},achievementIds:[...g.achievementIds]}};}
export function encodeSave(game:GameState,catId:CatId,savedAt=Date.now()){return JSON.stringify(makeSave(game,catId,savedAt),null,2);}
export function decodeSave(text:string,chooseCat:()=>CatId=()=>selectCat().id):PortableSave{
 if(text.length>maxSaveBytes)throw new Error('Save file is too large.');
 let value:unknown;try{value=JSON.parse(text);}catch{throw new Error('Invalid save file.');}
 if(!value||typeof value!=='object')throw new Error('Invalid save file.');
 const v=value as {version?:number;catId?:unknown;savedAt?:number;game?:unknown};
 if(v.version!==1&&v.version!==2&&v.version!==3&&v.version!==4&&v.version!==5&&v.version!==6)throw new Error('Unsupported save version.');
 const migrated=migrate(v.version===4||v.version===5||v.version===6?{...v,version:3}:v);
 if(!migrated)throw new Error('Save data is invalid.');
 const catId=v.version===4||v.version===5||v.version===6?cats.find(c=>c.id===v.catId)?.id:chooseCat();
 if(!catId)throw new Error('Unknown cat in save file.');
 return makeSave(migrated.game,catId,migrated.savedAt);
}
export function saveFilename(at:number){return 'GattoIncremental_'+new Date(at).toISOString().slice(0,19).replace('T','_').replace(/:/g,'-')+'.gatto';}
