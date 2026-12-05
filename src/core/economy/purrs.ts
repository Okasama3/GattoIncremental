import type {GameState} from '../../types/game';
import {Decimal} from './numbers';
import {economy} from '../../config/economy';
export function pps(game:GameState){return new Decimal(game.pettingLevel).mul(economy.ppsPerLevel);}
export function generate(game:GameState,amount:Decimal):GameState {if(amount.lte(0))return game;return {...game,purrs:new Decimal(game.purrs).add(amount).toString(),lifetimePurrs:new Decimal(game.lifetimePurrs).add(amount).toString()};}
export function displayPurrs(value:string|Decimal){const d=new Decimal(value);return d.lt(1e6)?Math.floor(d.toNumber()).toLocaleString('en-US'):d.toExponential(2);}
