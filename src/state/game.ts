import {create} from 'zustand';
import {initialGame,type GameState} from '../types/game';
import {advance} from '../core/engine/clock';
import {pet} from '../core/economy/petting';
import {buyUpgrade} from '../core/economy/upgrades';
import type {UpgradeId} from '../config/upgrades';
import {normalizeRewards,equipSkin} from '../core/achievements/achievements';
import type {SkinId} from '../config/achievements';
export const useGame=create<{game:GameState;lastPet:number|null;tick:(delta:number)=>void;restore:(game:GameState)=>void;reset:()=>void;pet:()=>boolean;purchase:(id?:UpgradeId)=>boolean;equip:(id:SkinId)=>void}>((set,get)=>({game:initialGame(),lastPet:null,tick:delta=>set(s=>({game:advance(s.game,delta)})),restore:game=>set({game:normalizeRewards(game),lastPet:null}),equip:id=>set(s=>({game:equipSkin(s.game,id)})),reset:()=>set({game:initialGame(),lastPet:null}),pet:()=>{const s=get();const result=pet(s.game,performance.now(),s.lastPet);if(result.accepted)set({game:result.game,lastPet:result.last});return result.accepted;},purchase:(id='petting')=>{const s=get();const game=buyUpgrade(s.game,id);if(game===s.game)return false;set({game});return true;}}));