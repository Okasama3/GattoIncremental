import {initialGame} from '../../src/types/game';
import {describe,it,expect} from 'vitest';
import {advance} from '../../src/core/engine/clock';
import {Decimal} from '../../src/core/economy/numbers';
describe('engine',()=>{it('advances by delta',()=>expect(advance({...initialGame(),elapsedMs:10,offlineMs:0},90).elapsedMs).toBe(100));it('rejects invalid deltas',()=>expect(advance({...initialGame(),elapsedMs:10,offlineMs:0},NaN).elapsedMs).toBe(10));it('supports large values',()=>expect(new Decimal('1e1500').mul(2).eq(new Decimal('2e1500'))).toBe(true));});