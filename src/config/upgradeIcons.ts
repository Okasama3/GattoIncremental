import type {UpgradeId} from './upgrades';
export const fallbackUpgradeIcon='assets/ui/midnight-cozy/upgrade-icon.svg';
export function upgradeIconPath(id:UpgradeId):string{return id==='petting'?'assets/ui/midnight-cozy/paw-icon.svg':'assets/toys/icons/'+id+'.svg';}
