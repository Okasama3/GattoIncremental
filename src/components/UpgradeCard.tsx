import type {GameState} from '../types/game';
import {findUpgrade,unlockLevel,type UpgradeDefinition,type UpgradeId} from '../config/upgrades';
import {canBuyUpgrade,isUnlocked,upgradeCost,upgradeLevel} from '../core/economy/upgrades';
import {displayPurrs} from '../core/economy/purrs';
import {Decimal} from '../core/economy/numbers';
import {UpgradeIcon} from './UpgradeIcon';
import styles from '../styles/App.module.css';
export function UpgradeCard({game,upgrade,next,disabled,onPurchase}:{game:GameState;upgrade:UpgradeDefinition;next?:UpgradeDefinition;disabled:boolean;onPurchase:(id:UpgradeId)=>void}){
 const level=upgradeLevel(game,upgrade.id),unlocked=isUnlocked(game,upgrade.id),prereq=upgrade.prerequisite?findUpgrade(upgrade.prerequisite):undefined;
 return <article className={styles.upgrade} data-locked={!unlocked}><div className={styles.upgradeInfo}><UpgradeIcon id={upgrade.id}/><div><strong>{upgrade.name}</strong><small>Level {level}</small><small className={styles.gain}>+{displayPurrs(new Decimal(upgrade.pps))} PPS / level</small>{!unlocked&&prereq&&<small>Requires {prereq.name} Lv. {unlockLevel}</small>}{unlocked&&next&&level<unlockLevel&&<div className={styles.unlockProgress}><progress value={level} max={unlockLevel} aria-label={'Progress to '+next.name}/><small>{level}/{unlockLevel} to {next.name}</small></div>}</div></div><button type="button" disabled={disabled||!canBuyUpgrade(game,upgrade.id)} onClick={()=>onPurchase(upgrade.id)} aria-label={unlocked?'Buy '+upgrade.name:'Locked '+upgrade.name}>{unlocked?'Buy · '+displayPurrs(upgradeCost(upgrade.id,level))+' Purrs':'Locked'}</button></article>;
}
