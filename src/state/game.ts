import {create} from 'zustand';
import type {GameState} from '../types/game';
import {advance} from '../core/engine/clock';
export const useGame=create<{game:GameState;tick:(delta:number)=>void;restore:(game:GameState)=>void}>(set=>({game:{elapsedMs:0,offlineMs:0},tick:delta=>set(s=>({game:advance(s.game,delta)})),restore:game=>set({game})}));