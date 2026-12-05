import {db,rpc} from './api';
import {decodeSave,makeSave,type PortableSave} from '../persistence/portable';
import type {GameState} from '../types/game';
import type {CatId} from '../config/cats';
export interface CloudRow {id:string;name:string;created_at:string;game_saves:{revision:number;snapshot:unknown;saved_at:string}|null}
export function listSessions(){return db<CloudRow[]>('game_sessions?select=id,name,created_at,game_saves(revision,snapshot,saved_at)&order=created_at.desc');}
export function createSession(){return rpc<string>('create_game_session',{p_name:'New Game'});}
export function readSnapshot(row:CloudRow){return row.game_saves?decodeSave(JSON.stringify(row.game_saves.snapshot)):null;}
export class CloudSession {
 readonly holder=crypto.randomUUID();private revision=0;private tail:Promise<void>=Promise.resolve();private last='';private closed=false;
 constructor(readonly id:string){}
 async acquire(){if(!await rpc<boolean>('acquire_game_lease',{p_session:this.id,p_holder:this.holder}))throw new Error('This game is open in another tab. Try again after its lease expires.');const grants=await db<{session_id:string}[]>('session_cosmetic_grants?select=session_id&session_id=eq.'+encodeURIComponent(this.id));const rows=await db<{revision:number;snapshot:unknown}[]>('game_saves?session_id=eq.'+encodeURIComponent(this.id)+'&select=revision,snapshot');this.revision=rows[0]?.revision??0;return rows[0]?decodeSave(JSON.stringify(rows[0].snapshot),undefined,grants.length>0):null;}
 save(game:GameState,cat:CatId,force=false){if(this.closed)return Promise.reject(new Error('Session closed.'));const snapshot:PortableSave=makeSave(game,cat);const fingerprint=JSON.stringify({cat,game:{...game,offlineMs:0}});const task=this.tail.then(async()=>{if(!force&&fingerprint===this.last){if(!await rpc<boolean>('acquire_game_lease',{p_session:this.id,p_holder:this.holder}))throw new Error('Session lease lost.');return;}this.revision=await rpc<number>('write_game_save',{p_session:this.id,p_holder:this.holder,p_revision:this.revision,p_snapshot:snapshot});this.last=fingerprint;});this.tail=task.catch(()=>{});return task;}
 async release(){this.closed=true;await this.tail;await rpc('release_game_lease',{p_session:this.id,p_holder:this.holder});}
}
