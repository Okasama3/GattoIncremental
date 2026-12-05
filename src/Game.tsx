import './styles/theme.css';
import {UiIcon} from './components/UiIcon';
import {economy} from './config/economy';
import {useEffect,useRef,useState} from 'react';
import {purrAudio} from './core/audio/AudioManager';
import {usePreferences} from './state/preferences';
import {useGame} from './state/game';
import {startClock} from './core/engine/clock';
import {emit} from './core/events/events';
import {SaveControls} from './components/SaveControls';
import {useSession} from './state/session';
import {config} from './config/game';
import {Achievements,Wardrobe} from './components/Collections';
import {achievements} from './config/achievements';
import {Cat} from './components/Cat';
import {ResourceCounter} from './components/ResourceCounter';
import {UpgradeList} from './components/UpgradeList';
import type {UpgradeId} from './config/upgrades';
import styles from './styles/App.module.css';
import type {CloudSession} from './backend/cloud';
export default function Game({cloud,onMenu}:{cloud?:CloudSession;onMenu:()=>Promise<void>}){
 const game=useGame(s=>s.game);const [tab,setTab]=useState<'petting'|'achievements'|'wardrobe'>('petting');const [notices,setNotices]=useState<string[]>([]);const seen=useRef(new Set(game.achievementIds));const revision=useSession(s=>s.revision);const [message,setMessage]=useState('Fresh session');const [feedback,setFeedback]=useState(0);const [saved,setSaved]=useState<{purrs:string;manualPets:number;pettingLevel:number;toyLevels:typeof game.toyLevels;achievementIds:string[];skinId:typeof game.skinId;elapsedMs:number}|null>(null);
 useEffect(()=>{const stop=startClock(delta=>{useGame.getState().tick(delta);emit({type:'tick',deltaMs:delta});},config.tickMs);return()=>{stop();purrAudio.dispose();};},[]);
 const [leaving,setLeaving]=useState(false);
 useEffect(()=>{const ids=game.achievementIds;const fresh=ids.filter(id=>!seen.current.has(id));seen.current=new Set(ids);if(fresh.length)setNotices(q=>[...q,...fresh]);},[game.achievementIds]);
 useEffect(()=>{if(!notices.length)return;const id=setTimeout(()=>setNotices(q=>q.slice(1)),4500);return()=>clearTimeout(id);},[notices]);
 const notice=achievements.find(a=>a.id===notices[0]);
 useEffect(()=>{if(!cloud)return;let live=true;const persist=()=>{void cloud.save(useGame.getState().game,useSession.getState().catId).then(()=>{if(live)setMessage('Cloud synchronized');}).catch(e=>{if(live)setMessage(String(e));});};persist();const timer=setInterval(persist,30000);return()=>{live=false;clearInterval(timer);};},[cloud]);
 async function menu(){setLeaving(true);try{await onMenu();}catch(e){setMessage(String(e));setLeaving(false);}}
 const dirty=saved?game.purrs!==saved.purrs||game.manualPets!==saved.manualPets||game.pettingLevel!==saved.pettingLevel||game.toyLevels!==saved.toyLevels||game.achievementIds!==saved.achievementIds||game.skinId!==saved.skinId||game.elapsedMs!==saved.elapsedMs:game.manualPets>0||game.pettingLevel>0||game.purrs!=='0'||game.lifetimePurrs!=='0';
 function onSaved(){const g=useGame.getState().game;setSaved(g);setMessage('Save exported');emit({type:'saved',at:Date.now()});}
 function onReset(){purrAudio.stop();setFeedback(0);setSaved(null);setNotices([]);seen.current=new Set();setTab('petting');}
 function onPet(){if(useGame.getState().pet()){setFeedback(n=>n+1);purrAudio.setMuted(usePreferences.getState().muted);purrAudio.pet();}}
 function onPurchase(id:UpgradeId){useGame.getState().purchase(id);}
 return <main className={styles.page}><ResourceCounter game={game}/><div className={styles.columns}><nav className={styles.panel} aria-label="Game navigation"><h2 className={styles.navHeading}>Activity</h2><div className={styles.activityNav}>{([["petting","Petting"],["achievements","Achievements"],["wardrobe","Wardrobe"]] as const).map(([id,label])=><button key={id} className={tab===id?styles.selected:undefined} aria-current={tab===id?"page":undefined} onClick={()=>setTab(id)}>{label}</button>)}</div>{cloud?<section className={styles.saveControls}><h2 className={styles.navHeading}>Game</h2><button disabled={leaving} onClick={()=>{void cloud.save(useGame.getState().game,useSession.getState().catId,true).then(()=>setMessage('Cloud saved')).catch(e=>setMessage(String(e)));}}>Save Game</button><small>Cloud autosave every 30 seconds · Session {cloud.id.slice(0,8)}</small></section>:<SaveControls onReset={onReset} onSaved={onSaved} onMessage={setMessage}/>}<section className={styles.saveControls}><button disabled={leaving} onClick={()=>void menu()}>Main Menu</button></section></nav><section className={styles.gameplay}>{tab==="achievements"?<Achievements game={game}/>:tab==="wardrobe"?<Wardrobe game={game}/>:<><h1>Petting</h1><Cat key={revision} onPet={onPet} disabled={false} feedback={feedback}/><div className={styles.action}><button disabled={false} onClick={onPet}><UiIcon name="heart-icon"/>Pet the cat</button><small>+{economy.purrsPerPet} Purr per pet</small></div></>}</section><aside className={styles.panel}><h2>Upgrades</h2><UpgradeList game={game} disabled={false} onPurchase={onPurchase}/></aside></div><footer className={styles.footer}><span>v0.0.11</span><UiIcon name="separator" className={styles.footerSeparator}/><span role="status">{message}{!cloud&&dirty?" · Unsaved progress":""}</span></footer>{notice&&<div className={styles.achievementToast} role="status"><strong>🏆 Achievement unlocked: {notice.name}</strong><small>{notice.description} · +0.5% PPS</small>{notice.skin&&<small>New skin: {notice.skin}</small>}<button aria-label="Dismiss achievement" onClick={()=>setNotices(q=>q.slice(1))}>×</button></div>}</main>;
}