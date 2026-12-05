import './styles/theme.css';
import {UiIcon} from './components/UiIcon';
import {economy} from './config/economy';
import {useEffect,useState} from 'react';
import {purrAudio} from './core/audio/AudioManager';
import {usePreferences} from './state/preferences';
import {useGame} from './state/game';
import {startClock} from './core/engine/clock';
import {emit} from './core/events/events';
import {SaveControls} from './components/SaveControls';
import {useSession} from './state/session';
import {config} from './config/game';
import {Cat} from './components/Cat';
import {ResourceCounter} from './components/ResourceCounter';
import {UpgradeList} from './components/UpgradeList';
import type {UpgradeId} from './config/upgrades';
import styles from './styles/App.module.css';
export default function App(){
 const game=useGame(s=>s.game);const revision=useSession(s=>s.revision);const [message,setMessage]=useState('Fresh session');const [feedback,setFeedback]=useState(0);const [saved,setSaved]=useState<{purrs:string;manualPets:number;pettingLevel:number;toyLevels:typeof game.toyLevels}|null>(null);
 useEffect(()=>{const stop=startClock(delta=>{useGame.getState().tick(delta);emit({type:'tick',deltaMs:delta});},config.tickMs);return()=>{stop();purrAudio.dispose();};},[]);
 const dirty=saved?game.purrs!==saved.purrs||game.manualPets!==saved.manualPets||game.pettingLevel!==saved.pettingLevel||game.toyLevels!==saved.toyLevels:game.manualPets>0||game.pettingLevel>0||game.purrs!=='0'||game.lifetimePurrs!=='0';
 function onSaved(){const g=useGame.getState().game;setSaved(g);setMessage('Save exported');emit({type:'saved',at:Date.now()});}
 function onReset(){purrAudio.stop();setFeedback(0);setSaved(null);}
 function onPet(){if(useGame.getState().pet()){setFeedback(n=>n+1);purrAudio.setMuted(usePreferences.getState().muted);purrAudio.pet();}}
 function onPurchase(id:UpgradeId){useGame.getState().purchase(id);}
 return <main className={styles.page}><ResourceCounter game={game}/><div className={styles.columns}><nav className={styles.panel} aria-label="Game navigation"><h2 className={styles.navHeading}>Activity</h2><span className={styles.selected} aria-current="page"><UiIcon name="paw-icon"/>Petting</span><SaveControls onReset={onReset} onSaved={onSaved} onMessage={setMessage}/></nav><section className={styles.gameplay}><h1>Petting</h1><Cat key={revision} onPet={onPet} disabled={false} feedback={feedback}/><div className={styles.action}><button disabled={false} onClick={onPet}><UiIcon name="heart-icon"/>Pet the cat</button><small>+{economy.purrsPerPet} Purr per pet</small></div></section><aside className={styles.panel}><h2>Upgrades</h2><UpgradeList game={game} disabled={false} onPurchase={onPurchase}/></aside></div><footer className={styles.footer}><span>v0.0.9</span><UiIcon name="separator" className={styles.footerSeparator}/><span role="status">{message}{dirty?" · Unsaved progress":""}</span></footer></main>;
}