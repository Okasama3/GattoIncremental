import {create} from 'zustand';
import {selectCat} from '../core/cats/selection';
import type {CatId} from '../config/cats';
export const useSession=create<{catId:CatId;revision:number;replace:(catId:CatId)=>void}>(set=>({catId:selectCat().id,revision:0,replace:catId=>set(s=>({catId,revision:s.revision+1}))}));
