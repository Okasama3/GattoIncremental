import {emptyToyLevels,type ToyId} from '../config/upgrades';
export interface GameState {elapsedMs:number;offlineMs:number;purrs:string;lifetimePurrs:string;manualPets:number;pettingLevel:number;toyLevels:Record<ToyId,number>}
export interface SaveData {version:3;savedAt:number;game:GameState}
export function initialGame():GameState{return {elapsedMs:0,offlineMs:0,purrs:'0',lifetimePurrs:'0',manualPets:0,pettingLevel:0,toyLevels:emptyToyLevels()};}
