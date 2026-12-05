import type {GameState} from '../../types/game';
import {economy} from '../../config/economy';
import {Decimal} from './numbers';
import {generate} from './purrs';
import {evaluateTransition} from '../achievements/achievements';
export function pettingCost(level:number){return new Decimal(economy.pettingCostMultiplier).pow(level).mul(economy.basePettingCost).ceil();}
export function canPurchase(game:GameState){return game.pettingLevel<Number.MAX_SAFE_INTEGER&&new Decimal(game.purrs).gte(pettingCost(game.pettingLevel));}
export function purchase(game:GameState):GameState{if(!canPurchase(game))return game;return evaluateTransition(game,{...game,purrs:new Decimal(game.purrs).sub(pettingCost(game.pettingLevel)).toString(),pettingLevel:game.pettingLevel+1},'upgrade');}
export function pet(game:GameState,now:number,last:number|null):{game:GameState;last:number|null;accepted:boolean}{if(!Number.isFinite(now)||(last!==null&&now-last<economy.manualPetCooldownMs))return {game,last,accepted:false};return {game:evaluateTransition(game,{...generate(game,new Decimal(economy.purrsPerPet)),manualPets:game.manualPets+1},'pet'),last:now,accepted:true};}
