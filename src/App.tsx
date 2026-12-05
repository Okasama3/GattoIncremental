import {useEffect,useState} from 'react';
import {useGame} from './state/game';
import {startClock} from './core/engine/clock';
import {emit} from './core/events/events';
import {load,save} from './persistence/save';
import {config} from './config/game';
import styles from './styles/App.module.css';
export default function App(){const [status,setStatus]=useState('Loading');useEffect(()=>{let stopped=false;let stop=()=>{};let timer:ReturnType<typeof setInterval>|undefined;async function init(){try{const restored=await load();if(stopped)return;if(restored)useGame.getState().restore(restored);setStatus('Ready');}catch{if(stopped)return;setStatus('Unavailable');}stop=startClock(delta=>{useGame.getState().tick(delta);emit({type:'tick',deltaMs:delta});},config.tickMs);timer=setInterval(()=>{const at=Date.now();void save(useGame.getState().game,at).then(()=>{if(!stopped){setStatus('Ready');emit({type:'saved',at});}}).catch(()=>{if(!stopped)setStatus('Save failed');});},config.autosaveMs);}void init();return()=>{stopped=true;stop();clearInterval(timer);};},[]);
return <main className={styles.page}><header>🐾 Gatto Incremental <small>v0.0.1</small></header><section><span className={styles.cat} aria-hidden="true">🐱</span><h1>Gatto Incremental</h1><p>A new adventure begins.</p><dl><dt>Engine</dt><dd>{status==='Loading'?'Loading':'Ready'}</dd><dt>Persistence</dt><dd>{status}</dd><dt>Game content</dt><dd>Pending</dd></dl>{import.meta.env.DEV&&<Debug/>}</section><footer>Development Build · GI-001</footer></main>;}
function Debug(){const game=useGame(s=>s.game);return <details><summary>Debug</summary><p>Elapsed: {Math.floor(game.elapsedMs/1000)}s · Offline: {Math.floor(game.offlineMs/1000)}s</p></details>;}
