export interface GameState { elapsedMs:number; offlineMs:number }
export interface SaveData {version:1; savedAt:number; game:GameState}