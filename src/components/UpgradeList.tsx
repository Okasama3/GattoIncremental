import type {GameState} from '../types/game';
import {upgrades,type UpgradeId} from '../config/upgrades';
import {UpgradeCard} from './UpgradeCard';
import styles from '../styles/App.module.css';
export function UpgradeList({game,disabled,onPurchase}:{game:GameState;disabled:boolean;onPurchase:(id:UpgradeId)=>void}){return <div className={styles.upgradeList} aria-label="Upgrade catalogue">{upgrades.map((upgrade,index)=><UpgradeCard key={upgrade.id} game={game} upgrade={upgrade} next={upgrades[index+1]} disabled={disabled} onPurchase={onPurchase}/>)}</div>;}
