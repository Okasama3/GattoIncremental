import {catLayers,type CatId} from '../config/cats';
import type {RewardSkin} from '../config/achievements';
import {isPrestige,prestigeLayers,prestigeVisibleLayers,type PrestigeLayer} from '../core/cats/prestige';
import type {visualState} from '../core/cats/animation';
import styles from '../styles/Cat.module.css';
type Visual=ReturnType<typeof visualState>;
export function CatRenderer({id,visual}:{id:CatId|RewardSkin;visual:Visual}){
 const base=import.meta.env.BASE_URL+'assets/cats/'+id+'/';
 const layer=(name:typeof catLayers[number]|PrestigeLayer,visible=true)=><img key={name} className={styles.layer} src={base+name+'.svg'} alt="" draggable={false} style={{visibility:visible?'visible':'hidden'}}/>;
 if(isPrestige(id)){const visible=prestigeVisibleLayers(visual);return <span className={styles.sprite+' '+styles.prestige} data-pose={visual.pose} data-motion={visual.motion} aria-hidden="true"><span className={styles.whole}>{prestigeLayers.map(name=>layer(name,visible.includes(name)))}</span></span>;}
 return <span className={styles.sprite} data-pose={visual.pose} data-motion={visual.motion} aria-hidden="true"><span className={styles.whole}>{layer('tail-idle',visual.tail==='tail-idle')}{layer('tail-raised',visual.tail==='tail-raised')}{layer('body')}<span className={styles.head}>{layer('head-ears')}{layer('eyes-idle',visual.eyes==='eyes-idle')}{layer('eyes-blink',visual.eyes==='eyes-blink')}{layer('eyes-petted',visual.eyes==='eyes-petted')}{layer('muzzle')}</span>{layer('collar')}{layer('purr-effect',visual.effect)}</span></span>;
}
