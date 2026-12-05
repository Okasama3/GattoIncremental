import {useEffect,useRef,useState} from 'react';
import {useGame} from '../state/game';
import {useSession} from '../state/session';
import {selectCat} from '../core/cats/selection';
import {downloadSave} from '../persistence/export';
import {readSave} from '../persistence/import';
import {readLegacySave} from '../persistence/save';
import type {PortableSave} from '../persistence/portable';
import type {SaveData} from '../types/game';
import styles from '../styles/App.module.css';
type Pending={kind:'new'}|{kind:'load';save:PortableSave};
export function SaveControls({onReset,onSaved,onMessage}:{onReset:()=>void;onSaved:()=>void;onMessage:(message:string)=>void}){
 const input=useRef<HTMLInputElement>(null),dialog=useRef<HTMLDialogElement>(null);
 const [pending,setPending]=useState<Pending|null>(null),[legacy,setLegacy]=useState<SaveData|null>(null),[reading,setReading]=useState(false);
 useEffect(()=>{let active=true;void readLegacySave().then(v=>{if(active)setLegacy(v);}).catch(()=>{});return()=>{active=false;};},[]);
 useEffect(()=>{const el=dialog.current;if(pending&&el&&!el.open)el.showModal();else if(!pending&&el?.open)el.close();},[pending]);
 function saveNow(){try{downloadSave(useGame.getState().game,useSession.getState().catId);onSaved();}catch{onMessage('Save export failed.');}}
 async function choose(file:File|undefined){if(!file)return;setReading(true);try{const save=await readSave(file);setPending({kind:'load',save});}catch(e){onMessage(e instanceof Error?e.message:'Could not read save.');}finally{setReading(false);}}
 function confirm(){if(!pending)return;onReset();if(pending.kind==='new'){useGame.getState().reset();useSession.getState().replace(selectCat().id);onMessage('New game started.');}else{useGame.getState().restore(pending.save.game);useSession.getState().replace(pending.save.catId);onMessage('Save loaded.');}setPending(null);}
 function exportLegacy(){if(!legacy)return;try{downloadSave(legacy.game,selectCat().id,legacy.savedAt);onMessage('Previous browser save exported.');setLegacy(null);}catch{onMessage('Legacy export failed.');}}
 return <section className={styles.saveControls} aria-label="Game controls"><h2 className={styles.navHeading}>Game</h2><button type="button" onClick={saveNow}>Save Game</button><button type="button" disabled={reading} onClick={()=>input.current?.click()}>{reading?'Reading save…':'Load Game'}</button><input ref={input} type="file" accept=".gatto,.json,application/json" hidden onChange={e=>{const file=e.currentTarget.files?.[0];e.currentTarget.value='';void choose(file);}}/><button type="button" disabled={reading} onClick={()=>setPending({kind:'new'})}>New Game</button>{legacy&&<button type="button" onClick={exportLegacy}>Export previous browser save</button>}<small>Refreshing starts a new game. Save before leaving.</small><dialog ref={dialog} className={styles.gameDialog} aria-labelledby="game-confirm-title" onCancel={e=>{e.preventDefault();setPending(null);}}><h2 id="game-confirm-title">{pending?.kind==='load'?'Load saved game?':'Start a new game?'}</h2><p>Current unsaved progress will be lost. {pending?.kind==='load'?'The selected save will replace this session.':'All upgrades and Purrs will reset.'}</p>{pending?.kind==='load'&&<p>Saved: {new Date(pending.save.savedAt).toLocaleString()}</p>}<div className={styles.dialogActions}><button type="button" autoFocus onClick={()=>setPending(null)}>Cancel</button><button type="button" onClick={confirm}>{pending?.kind==='load'?'Load Game':'New Game'}</button></div></dialog></section>;
}
