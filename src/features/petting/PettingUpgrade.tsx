import {UiIcon} from '../../components/UiIcon';
import type {GameState} from '../../types/game';
import {canPurchase,pettingCost} from '../../core/economy/petting';
import {displayPurrs} from '../../core/economy/purrs';
import styles from '../../styles/App.module.css';
export function PettingUpgrade({game,onPurchase,disabled}:{game:GameState;onPurchase:()=>void;disabled:boolean}){return <article className={styles.upgrade}><div className={styles.upgradeInfo}><UiIcon name="upgrade-icon"/><div><strong>Petting</strong><small>Level {game.pettingLevel}</small><small className={styles.gain}>+1 PPS</small></div></div><button disabled={disabled||!canPurchase(game)} onClick={onPurchase}>Buy · {displayPurrs(pettingCost(game.pettingLevel))} Purrs</button></article>;}
