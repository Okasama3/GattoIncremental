import {initialGame,type GameState,type SaveData} from '../types/game';
import {emptyToyLevels,toyIds,unlockLevel} from '../config/upgrades';
import {Decimal} from '../core/economy/numbers';
import {normalizeRewards} from '../core/achievements/achievements';
function amount(v:unknown):v is string{if(typeof v!=='string'||!/^\d+(\.\d+)?(e[+-]?\d+)?$/i.test(v))return false;const d=new Decimal(v);return Number.isFinite(d.mantissa)&&Number.isFinite(d.exponent)&&d.gte(0);}
export function migrate(value:unknown):SaveData|null{
 if(!value||typeof value!=='object')return null;
 const v=value as {version:number;savedAt:number;game:GameState};const g=v.game;
 if(!g||!Number.isFinite(v.savedAt)||v.savedAt<0||!Number.isFinite(g.elapsedMs)||g.elapsedMs<0||!Number.isFinite(g.offlineMs)||g.offlineMs<0)return null;
 if(v.version===1)return {version:3,savedAt:v.savedAt,game:normalizeRewards({...initialGame(),elapsedMs:g.elapsedMs,offlineMs:g.offlineMs})};
 if((v.version!==2&&v.version!==3)||!amount(g.purrs)||!amount(g.lifetimePurrs)||new Decimal(g.lifetimePurrs).lt(new Decimal(g.purrs))||!Number.isSafeInteger(g.manualPets)||g.manualPets<0||!Number.isSafeInteger(g.pettingLevel)||g.pettingLevel<0)return null;
 if(v.version===2)return {version:3,savedAt:v.savedAt,game:normalizeRewards({...g,toyLevels:emptyToyLevels(),achievementIds:[],skinId:'original'})};
 if(!g.toyLevels||typeof g.toyLevels!=='object'||Array.isArray(g.toyLevels)||Object.keys(g.toyLevels).length!==toyIds.length)return null;
 let previous=g.pettingLevel;
 for(const id of toyIds){if(!Object.prototype.hasOwnProperty.call(g.toyLevels,id))return null;const level=g.toyLevels[id];if(!Number.isSafeInteger(level)||level<0||(level>0&&previous<unlockLevel))return null;previous=level;}
 return {version:3,savedAt:v.savedAt,game:normalizeRewards(g)};
}
export function valid(value:unknown){return migrate(value)!==null;}
function open():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const req=indexedDB.open('gatto-incremental',1);req.onupgradeneeded=()=>req.result.createObjectStore('saves');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
export async function save(game:GameState,now=Date.now()){const db=await open();try{await new Promise<void>((resolve,reject)=>{const tx=db.transaction('saves','readwrite');const store=tx.objectStore('saves');const get=store.get('current');get.onsuccess=()=>{if(valid(get.result))store.put(get.result,'backup');store.put({version:3,savedAt:now,game},'current');};tx.oncomplete=()=>resolve();tx.onabort=()=>reject(tx.error);tx.onerror=()=>reject(tx.error);});}finally{db.close();}}
export async function load(now=Date.now()):Promise<GameState|null>{const db=await open();try{return await new Promise((resolve,reject)=>{const tx=db.transaction('saves','readonly');const store=tx.objectStore('saves');const current=store.get('current');const backup=store.get('backup');tx.oncomplete=()=>{const v=migrate(current.result)??migrate(backup.result);resolve(v?{...v.game,offlineMs:Math.max(0,now-v.savedAt)}:null);};tx.onabort=()=>reject(tx.error);tx.onerror=()=>reject(tx.error);});}finally{db.close();}}

// Legacy IndexedDB is read only in the live application. Export does not delete it.
export async function readLegacySave():Promise<SaveData|null>{const db=await open();try{return await new Promise((resolve,reject)=>{const tx=db.transaction('saves','readonly');const store=tx.objectStore('saves');const current=store.get('current'),backup=store.get('backup');tx.oncomplete=()=>resolve(migrate(current.result)??migrate(backup.result));tx.onabort=()=>reject(tx.error);tx.onerror=()=>reject(tx.error);});}finally{db.close();}}
