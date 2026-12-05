import {create} from 'zustand';
import {initialGame,type GameState} from '../types/game';
import {advance} from '../core/engine/clock';
import {pet,purchase} from '../core/economy/petting';
export const useGame=create<{game:GameState;lastPet:number|null;tick:(delta:number)=>void;restore:(game:GameState)=>void;pet:()=>boolean;purchase:()=>boolean}>((set,get)=>({game:initialGame(),lastPet:null,tick:delta=>set(s=>({game:advance(s.game,delta)})),restore:game=>set({game,lastPet:null}),pet:()=>{const s=get();const result=pet(s.game,performance.now(),s.lastPet);if(result.accepted)set({game:result.game,lastPet:result.last});return result.accepted;},purchase:()=>{const s=get();const game=purchase(s.game);if(game===s.game)return false;set({game});return true;}}));