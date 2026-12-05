import {useEffect} from 'react';
import {purrAudio} from '../core/audio/AudioManager';
import {cats} from '../config/cats';
import {useSession} from '../state/session';
import {useCatAnimation} from '../hooks/useCatAnimation';
import {useGame} from '../state/game';
import {UiIcon} from './UiIcon';
import {CatRenderer} from './CatRenderer';
import styles from '../styles/App.module.css';
export function Cat({onPet,disabled,feedback}:{onPet:()=>void;disabled:boolean;feedback:number}){
 const catId=useSession(s=>s.catId);const cat=cats.find(c=>c.id===catId)??cats[0];const lastPet=useGame(s=>s.lastPet);const skin=useGame(s=>s.game.skinId);const visual=useCatAnimation(lastPet);useEffect(()=>{purrAudio.select(cat.id);},[cat.id]);
 return <div className={styles.catArea}><div className={styles.catStage}><UiIcon name="cat-halo" className={styles.halo}/><UiIcon name="cat-shadow" className={styles.shadow}/><UiIcon name="sparkle" className={styles.sparkleLeft}/><UiIcon name="sparkle" className={styles.sparkleRight}/><button type="button" className={styles.cat} onClick={onPet} disabled={disabled} aria-label={'Pet '+cat.name}><CatRenderer id={skin==='original'?cat.id:skin} visual={visual}/></button>{feedback>0&&<span key={feedback} className={styles.feedback} aria-hidden="true">+1 Purr ♥</span>}</div><p className={styles.catName}>{cat.name}</p></div>;
}
