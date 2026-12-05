import {economy} from './economy';
export const toyIds=['yarn-ball','feather-wand','catnip-mouse','laser-pointer','jingle-ball','stuffed-fish','crinkle-ball','toy-butterfly','cardboard-roll','fluffy-pom-pom','wind-up-mouse','cat-tunnel'] as const;
export type ToyId=typeof toyIds[number];
export type UpgradeId='petting'|ToyId;
export interface UpgradeDefinition {id:UpgradeId;name:string;baseCost:number;pps:number;prerequisite:UpgradeId|null}
const names=['Yarn Ball','Feather Wand','Catnip Mouse','Laser Pointer','Jingle Ball','Stuffed Fish','Crinkle Ball','Toy Butterfly','Cardboard Roll','Fluffy Pom-Pom','Wind-up Mouse','Cat Tunnel'];
export const unlockLevel=10;
export const upgrades:readonly UpgradeDefinition[]=[{id:'petting',name:'Petting',baseCost:economy.basePettingCost,pps:economy.ppsPerLevel,prerequisite:null},...toyIds.map((id,i)=>({id,name:names[i],baseCost:Math.ceil(25*2.5**i),pps:2*2**i,prerequisite:i===0?'petting' as const:toyIds[i-1]}))];
export function emptyToyLevels():Record<ToyId,number>{return Object.fromEntries(toyIds.map(id=>[id,0])) as Record<ToyId,number>;}
export function findUpgrade(id:string){return upgrades.find(u=>u.id===id);}
