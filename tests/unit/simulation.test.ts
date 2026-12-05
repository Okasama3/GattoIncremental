import {initialGame} from '../../src/types/game';
import {it,expect} from 'vitest';
import {simulate} from '../../src/core/engine/simulation';
import {advance} from '../../src/core/engine/clock';
it('simulates thirty days of engine time',()=>expect(simulate({...initialGame(),elapsedMs:0,offlineMs:0},30*86400000,60000,advance).elapsedMs).toBe(2592000000));
it('handles a partial final step',()=>expect(simulate(0,105,10,(s,d)=>s+d)).toBe(105));
it('reproduces seeded outcomes',()=>{const run=(seed:number)=>simulate(0,100,10,(s,_d,c)=>s+c.random(),seed);expect(run(1)).toBe(run(1));expect(run(1)).not.toBe(run(2));});
it('rejects invalid simulation inputs',()=>{expect(()=>simulate(0,100,0,s=>s)).toThrow(RangeError);expect(()=>simulate(0,Infinity,1,s=>s)).toThrow(RangeError);});
it('supports zero duration',()=>expect(simulate(42,0,10,s=>s+1)).toBe(42));
