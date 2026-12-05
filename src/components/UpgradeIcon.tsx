import type {UpgradeId} from '../config/upgrades';
import {upgradeIconPath,fallbackUpgradeIcon} from '../config/upgradeIcons';
export function UpgradeIcon({id}:{id:UpgradeId}){
 const base=import.meta.env.BASE_URL;
 return <img key={id} src={base+upgradeIconPath(id)} alt="" aria-hidden="true" draggable={false} width={36} height={36} onError={e=>{const img=e.currentTarget;const fallback=base+fallbackUpgradeIcon;if(img.getAttribute('src')!==fallback)img.src=fallback;}}/>;
}
