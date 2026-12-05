import {it,expect} from 'vitest';
import {readFileSync,existsSync} from 'node:fs';
import {upgrades,toyIds} from '../../src/config/upgrades';
import {upgradeIconPath,fallbackUpgradeIcon} from '../../src/config/upgradeIcons';
it('all thirteen upgrades have distinct icons',()=>{expect(upgrades).toHaveLength(13);expect(new Set(upgrades.map(u=>upgradeIconPath(u.id))).size).toBe(13);});
it('petting uses the approved paw icon',()=>expect(upgradeIconPath('petting')).toBe('assets/ui/midnight-cozy/paw-icon.svg'));
it.each(toyIds)('uses the designer icon for %s',id=>expect(upgradeIconPath(id)).toBe('assets/toys/icons/'+id+'.svg'));
it('every mapped SVG and generic fallback exist',()=>{for(const path of [...upgrades.map(u=>upgradeIconPath(u.id)),fallbackUpgradeIcon]){expect(existsSync('public/'+path)).toBe(true);expect(readFileSync('public/'+path,'utf8')).toMatch(/<svg\b/);}});
