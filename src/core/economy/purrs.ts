import type {GameState} from '../../types/game';
import {Decimal} from './numbers';
import {basePps,achievementMultiplier} from '../achievements/achievements';
export function pps(game:GameState){return basePps(game).mul(achievementMultiplier(game));}
export function generate(game:GameState,amount:Decimal):GameState {if(amount.lte(0))return game;return {...game,purrs:new Decimal(game.purrs).add(amount).toString(),lifetimePurrs:new Decimal(game.lifetimePurrs).add(amount).toString()};}
export function displayPurrs(value:string|Decimal){const d=new Decimal(value);return d.lt(1e6)?Math.floor(d.toNumber()).toLocaleString('en-US'):d.toExponential(2);}
