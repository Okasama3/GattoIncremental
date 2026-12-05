import {it,expect} from 'vitest';
import {initialGame} from '../../src/types/game';
import {equipSkin,isSkinUnlocked,achievementMultiplier} from '../../src/core/achievements/achievements';
import {prestigeSkin} from '../../src/config/achievements';
import {encodeSave,decodeSave} from '../../src/persistence/portable';
import {pps} from '../../src/core/economy/purrs';
it('verified entitlement unlocks only cosmetic without achievement changes',()=>{const g={...initialGame(),adminPrestige:true};const next=equipSkin(g,prestigeSkin);expect(next.skinId).toBe(prestigeSkin);expect(next.achievementIds).toEqual([]);expect(achievementMultiplier(next)).toBe(1);expect(pps(next).eq(pps(g))).toBe(true);});
it('save excludes administrative entitlement and requires verified grant on restore',()=>{const g=equipSkin({...initialGame(),adminPrestige:true},prestigeSkin);const text=encodeSave(g,'cozy-standard',0);expect(JSON.parse(text).game.adminPrestige).toBeUndefined();expect(decodeSave(text).game.skinId).toBe('original');const verified=decodeSave(text,undefined,true);expect(verified.game.skinId).toBe(prestigeSkin);expect(isSkinUnlocked(verified.game,prestigeSkin)).toBe(true);});
it('forged imported entitlement is ignored',()=>{const g={...initialGame(),adminPrestige:true,skinId:prestigeSkin};const saved=decodeSave(JSON.stringify({version:6,savedAt:0,catId:'cozy-standard',game:g}));expect(isSkinUnlocked(saved.game,prestigeSkin)).toBe(false);});
