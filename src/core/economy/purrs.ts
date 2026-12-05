import type {GameState} from '../../types/game';
import {Decimal} from './numbers';
import {upgrades} from '../../config/upgrades';
import {upgradeLevel} from './upgrades';
export function pps(game:GameState){return upgrades.reduce((sum,u)=>sum.add(new Decimal(upgradeLevel(game,u.id)).mul(u.pps)),new Decimal(0));}
export function generate(game:GameState,amount:Decimal):GameState {if(amount.lte(0))return game;return {...game,purrs:new Decimal(game.purrs).add(amount).toString(),lifetimePurrs:new Decimal(game.lifetimePurrs).add(amount).toString()};}
export function displayPurrs(value:string|Decimal){const d=new Decimal(value);return d.lt(1e6)?Math.floor(d.toNumber()).toLocaleString('en-US'):d.toExponential(2);}
