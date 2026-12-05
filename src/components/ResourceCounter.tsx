import {AudioToggle} from './AudioToggle';
import {UiIcon} from './UiIcon';
import type {GameState} from '../types/game';
import {displayPurrs,pps} from '../core/economy/purrs';
import styles from '../styles/App.module.css';
export function ResourceCounter({game}:{game:GameState}){return <header className={styles.resources}><div className={styles.headerInner}><strong className={styles.brand}><UiIcon name="paw-icon"/>Gatto Incremental</strong><div className={styles.resourceValues}><div className={styles.resource}><small>Purrs</small><b className={styles.purrCount}>{displayPurrs(game.purrs)}</b></div><div className={styles.resource}><small>Per second</small><b>{displayPurrs(pps(game))}</b></div></div><AudioToggle/></div></header>;}
