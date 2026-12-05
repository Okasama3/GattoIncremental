import type {GameState} from '../types/game';
import {displayPurrs,pps} from '../core/economy/purrs';
import styles from '../styles/App.module.css';
export function ResourceCounter({game}:{game:GameState}){return <header className={styles.resources}><strong>Gatto Incremental</strong><div><small>Purrs</small><b>{displayPurrs(game.purrs)}</b></div><div><small>Purrs / second</small><b>{displayPurrs(pps(game))}</b></div><small>v0.0.3</small></header>;}
