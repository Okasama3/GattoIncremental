import {useEffect,useState} from 'react';
import {purrAudio} from './core/audio/AudioManager';
import {usePreferences} from './state/preferences';
import {useGame} from './state/game';
import {startClock} from './core/engine/clock';
import {emit} from './core/events/events';
import {load,save} from './persistence/save';
import {config} from './config/game';
import {Cat} from './components/Cat';
import {ResourceCounter} from './components/ResourceCounter';
import {PettingUpgrade} from './features/petting/PettingUpgrade';
import styles from './styles/App.module.css';
export default function App(){
 const game=useGame(s=>s.game);const [status,setStatus]=useState('Loading');const [feedback,setFeedback]=useState(0);
 useEffect(()=>{let stopped=false;let stop=()=>{};let timer:ReturnType<typeof setInterval>|undefined;
 async function persist(){const at=Date.now();try{await save(useGame.getState().game,at);if(!stopped){setStatus('Ready');emit({type:'saved',at});}}catch{if(!stopped)setStatus('Save failed');}}
 const onHidden=()=>{if(document.visibilityState==='hidden')void persist();};
 const onPageHide=()=>{void persist();};
 async function init(){try{const restored=await load();if(stopped)return;if(restored)useGame.getState().restore(restored);setStatus('Ready');}catch{if(stopped)return;setStatus('Unavailable');}stop=startClock(delta=>{useGame.getState().tick(delta);emit({type:'tick',deltaMs:delta});},config.tickMs);timer=setInterval(()=>void persist(),config.autosaveMs);document.addEventListener('visibilitychange',onHidden);window.addEventListener('pagehide',onPageHide);}
 void init();return()=>{stopped=true;stop();clearInterval(timer);purrAudio.dispose();document.removeEventListener('visibilitychange',onHidden);window.removeEventListener('pagehide',onPageHide);};},[]);
 const ready=status!=='Loading';
 function persistAction(){void save(useGame.getState().game).catch(()=>setStatus('Save failed'));}
 function onPet(){if(ready&&useGame.getState().pet()){setFeedback(n=>n+1);persistAction();purrAudio.setMuted(usePreferences.getState().muted);purrAudio.pet();}}
 function onPurchase(){if(ready&&useGame.getState().purchase())persistAction();}
 return <main className={styles.page}><ResourceCounter game={game}/><div className={styles.columns}><nav className={styles.panel} aria-label="Game navigation"><h2>Navigation</h2><span className={styles.selected}>Petting</span></nav><section className={styles.gameplay}><h1>Petting</h1><Cat onPet={onPet} disabled={!ready} feedback={feedback}/><div className={styles.action}><button disabled={!ready} onClick={onPet}>Pet the cat</button><small>+1 Purr per pet</small></div></section><aside className={styles.panel}><h2>Upgrades</h2><PettingUpgrade game={game} disabled={!ready} onPurchase={onPurchase}/></aside></div><footer>GI-004 · Save: {status}</footer></main>;
}