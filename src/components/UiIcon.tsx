export type UiAsset='paw-icon'|'heart-icon'|'sound-icon'|'upgrade-icon'|'cat-halo'|'cat-shadow'|'sparkle'|'separator';
export function UiIcon({name,className}:{name:UiAsset;className?:string}){return <img src={import.meta.env.BASE_URL+'assets/ui/midnight-cozy/'+name+'.svg'} alt="" aria-hidden="true" draggable={false} className={className}/>;}
