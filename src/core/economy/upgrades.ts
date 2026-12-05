import type {GameState} from '../../types/game';
import {findUpgrade,unlockLevel,type UpgradeId} from '../../config/upgrades';
import {economy} from '../../config/economy';
import {Decimal} from './numbers';
import {evaluateTransition} from '../achievements/achievements';
export function upgradeLevel(game:GameState,id:UpgradeId){return id==='petting'?game.pettingLevel:game.toyLevels[id];}
export function isUnlocked(game:GameState,id:string){const u=findUpgrade(id);return !!u&&(u.prerequisite===null||upgradeLevel(game,u.prerequisite)>=unlockLevel);}
export function upgradeCost(id:string,level:number):Decimal{const u=findUpgrade(id);if(!u||!Number.isSafeInteger(level)||level<0)throw new RangeError('Invalid upgrade or level');const n=u.baseCost*economy.pettingCostMultiplier**level;if(Number.isFinite(n)&&n<=Number.MAX_SAFE_INTEGER)return new Decimal(Math.ceil(n));return new Decimal(economy.pettingCostMultiplier).pow(level).mul(u.baseCost).ceil();}
export function canBuyUpgrade(game:GameState,id:string){const u=findUpgrade(id);if(!u||!isUnlocked(game,id))return false;const level=upgradeLevel(game,u.id);if(!Number.isSafeInteger(level)||level<0||level>=Number.MAX_SAFE_INTEGER)return false;const cost=upgradeCost(id,level);return Number.isFinite(cost.mantissa)&&Number.isFinite(cost.exponent)&&new Decimal(game.purrs).gte(cost);}
export function buyUpgrade(game:GameState,id:string):GameState{const u=findUpgrade(id);if(!u||!canBuyUpgrade(game,id))return game;const level=upgradeLevel(game,u.id);const purrs=new Decimal(game.purrs).sub(upgradeCost(id,level)).toString();return evaluateTransition(game,u.id==='petting'?{...game,purrs,pettingLevel:level+1}:{...game,purrs,toyLevels:{...game.toyLevels,[u.id]:level+1}},'upgrade');}
