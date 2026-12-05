import {encodeSave,saveFilename} from './portable';
import type {GameState} from '../types/game';
import type {CatId} from '../config/cats';
export function downloadSave(game:GameState,catId:CatId,at=Date.now()){
 const blob=new Blob([encodeSave(game,catId,at)],{type:'application/json'});
 const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=saveFilename(at);
 document.body.append(link);try{link.click();}finally{link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
}
