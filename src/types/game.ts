export interface GameState {elapsedMs:number;offlineMs:number;purrs:string;lifetimePurrs:string;manualPets:number;pettingLevel:number}
export interface SaveData {version:2;savedAt:number;game:GameState}
export function initialGame():GameState{return {elapsedMs:0,offlineMs:0,purrs:'0',lifetimePurrs:'0',manualPets:0,pettingLevel:0};}