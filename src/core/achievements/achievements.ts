import type {GameState} from '../../types/game';
import {achievements,bonusPerAchievement,skinIds,prestigeSkin,prestigeAchievementIds,type Achievement,type SkinId,type Metric} from '../../config/achievements';
import {upgrades,toyIds} from '../../config/upgrades';
import {Decimal} from '../economy/numbers';
export function basePps(game:GameState){return upgrades.reduce((sum,u)=>sum.add(new Decimal(u.id==='petting'?game.pettingLevel:game.toyLevels[u.id]).mul(u.pps)),new Decimal(0));}
export function achievementMultiplier(game:GameState){return 1+game.achievementIds.length*bonusPerAchievement;}
export function achievementProgress(game:GameState,a:Achievement):Decimal{const levels=toyIds.map(id=>game.toyLevels[id]);switch(a.metric){case 'petting':return new Decimal(game.manualPets);case 'lifetime':return new Decimal(game.lifetimePurrs);case 'production':return basePps(game).mul(achievementMultiplier(game));case 'toys':return new Decimal(toyIds.filter((_,i)=>(i===0?game.pettingLevel:levels[i-1])>=10).length);case 'max-upgrade':return new Decimal(Math.max(game.pettingLevel,...levels));case 'max-toy':return new Decimal(Math.max(...levels));case 'min-toy':return new Decimal(Math.min(...levels));case 'playtime':return new Decimal(game.elapsedMs);}}
// Game state transitions are immutable. Cache only the pending catalogue for an
// unchanged achievement array; never cache mutable balances or upgrade values.
const metrics:readonly Metric[]=['petting','lifetime','toys','max-upgrade','max-toy','min-toy','playtime','production'];
const pendingCache=new WeakMap<string[],ReadonlyMap<Metric,readonly Achievement[]>>();
const evaluated=new WeakSet<GameState>();
function pendingFor(ids:string[]){
 const cached=pendingCache.get(ids);if(cached)return cached;
 const unlocked=new Set(ids);const result=new Map<Metric,Achievement[]>();
 for(const metric of metrics)result.set(metric,achievements.filter(a=>a.metric===metric&&!unlocked.has(a.id)).sort((a,b)=>a.target-b.target));
 pendingCache.set(ids,result);return result;
}
const petMetrics:readonly Metric[]=['petting','lifetime'];
const tickMetrics:readonly Metric[]=['lifetime','playtime'];
const upgradeMetrics:readonly Metric[]=['toys','max-upgrade','max-toy','min-toy','production'];
function evaluate(game:GameState,changed:readonly Metric[]):GameState{
 const pending=pendingFor(game.achievementIds);let earned:string[]|undefined;
 // Each metric is calculated at most once per event. Numeric counters are
 // exact safe integers; lifetime and production retain Decimal comparisons.
 for(const metric of changed){
  if(metric==='production')continue;
  const list=pending.get(metric);if(!list?.length)continue;
  let value:number|Decimal;
  switch(metric){
   case 'petting':value=game.manualPets;break;
   case 'lifetime':value=new Decimal(game.lifetimePurrs);break;
   case 'playtime':value=game.elapsedMs;break;
   case 'toys':value=0;for(let i=0;i<toyIds.length;i++)if((i===0?game.pettingLevel:game.toyLevels[toyIds[i-1]])>=10)value++;break;
   case 'max-upgrade':value=Math.max(game.pettingLevel,...toyIds.map(id=>game.toyLevels[id]));break;
   case 'max-toy':value=Math.max(...toyIds.map(id=>game.toyLevels[id]));break;
   case 'min-toy':value=Math.min(...toyIds.map(id=>game.toyLevels[id]));break;
  }
  for(const a of list){if(typeof value==='number'?value<a.target:!value.gte(a.target))break;(earned??=[]).push(a.id);}
 }
 // PPS is the only achievement metric affected by newly earned bonuses.
 // Ascending thresholds reach the same fixed point without rescanning other metrics.
 if(earned?.length||changed.includes('production')){
  const list=pending.get('production');if(list?.length){
   const base=basePps(game);let count=game.achievementIds.length+(earned?.length??0);
   for(const a of list){if(!base.mul(1+count*bonusPerAchievement).gte(a.target))break;(earned??=[]).push(a.id);count++;}
  }
 }
 if(!earned?.length){evaluated.add(game);return game;}
 const unlocked=new Set([...game.achievementIds,...earned]);const next={...game,achievementIds:achievements.filter(a=>unlocked.has(a.id)).map(a=>a.id)};
 evaluated.add(next);return next;
}
export function evaluateAchievements(game:GameState):GameState{return evaluated.has(game)?game:evaluate(game,metrics);}
export function evaluateTransition(previous:GameState,next:GameState,event:'pet'|'tick'|'upgrade'):GameState{
 // Unknown fixtures or imported state receive a complete evaluation.
 return evaluate(next,evaluated.has(previous)?event==='pet'?petMetrics:event==='tick'?tickMetrics:upgradeMetrics:metrics);
}
export function prestigeProgress(game:GameState){return prestigeAchievementIds.filter(id=>game.achievementIds.includes(id)).length;}
export function isSkinUnlocked(game:GameState,id:SkinId){return id==='original'||(id===prestigeSkin?game.adminPrestige===true||prestigeProgress(game)===prestigeAchievementIds.length:achievements.some(a=>a.skin===id&&game.achievementIds.includes(a.id)));}
export function equipSkin(game:GameState,id:SkinId):GameState{return skinIds.includes(id)&&isSkinUnlocked(game,id)&&game.skinId!==id?{...game,skinId:id}:game;}
export function normalizeRewards(game:GameState):GameState{const ids=Array.isArray(game.achievementIds)?game.achievementIds:[];const clean=evaluateAchievements({...game,achievementIds:achievements.filter(a=>ids.includes(a.id)).map(a=>a.id),skinId:'original'});return skinIds.includes(game.skinId)&&isSkinUnlocked(clean,game.skinId)?{...clean,skinId:game.skinId}:clean;}
