import {useEffect,useState} from 'react';
import {purrAudio} from '../core/audio/AudioManager';
import {selectCat} from '../core/cats/selection';
import {useCatAnimation} from '../hooks/useCatAnimation';
import {useGame} from '../state/game';
import {CatRenderer} from './CatRenderer';
import styles from '../styles/App.module.css';
export function Cat({onPet,disabled,feedback}:{onPet:()=>void;disabled:boolean;feedback:number}){
 const [cat]=useState(()=>selectCat());const lastPet=useGame(s=>s.lastPet);const visual=useCatAnimation(lastPet);useEffect(()=>{purrAudio.select(cat.id);},[cat.id]);
 return <div className={styles.catArea}><button type="button" className={styles.cat} onClick={onPet} disabled={disabled} aria-label={'Pet '+cat.name}><CatRenderer id={cat.id} visual={visual}/></button>{feedback>0&&<span key={feedback} className={styles.feedback} aria-hidden="true">+1 Purr ♥</span>}</div>;
}
