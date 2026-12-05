import {useEffect} from 'react';
import {achievements,skins} from '../config/achievements';
import {achievementNoticeMs,prestigeNotice} from '../core/achievements/notifications';
import {useGame} from '../state/game';
import styles from '../styles/App.module.css';
export function AchievementNotice(){
 const id=useGame(s=>s.notices[0]);
 const dismiss=useGame(s=>s.dismissNotice);
 useEffect(()=>{if(!id)return;const timer=setTimeout(()=>dismiss(id),achievementNoticeMs);return()=>clearTimeout(timer);},[id,dismiss]);
 const notice=achievements.find(a=>a.id===id);const prestige=id===prestigeNotice;
 return <div className={styles.achievementOverlay} aria-live="polite" aria-atomic="true">{prestige?<div key={id} className={styles.achievementToast} data-prestige="true"><span className={styles.noticeIcon} aria-hidden="true">♛</span><div className={styles.noticeCopy}><span className={styles.noticeLabel}>100% completion</span><strong>The Ultimate Gatto</strong><small>You have completed every original achievement!</small><small className={styles.noticeReward}>Prestige Maine Coon unlocked!</small></div><div className={styles.noticeTimer} aria-hidden="true"/><button type="button" aria-label="Dismiss completion notification" onClick={()=>dismiss(prestigeNotice)}>×</button></div>:notice&&<div key={id} className={styles.achievementToast}><span className={styles.noticeIcon} aria-hidden="true">{notice.icon}</span><div className={styles.noticeCopy}><span className={styles.noticeLabel}>Achievement unlocked</span><strong>{notice.name}</strong><small>{notice.description}</small><small className={styles.noticeReward}>+0.5% global PPS{notice.skin?' · '+skins.find(s=>s.id===notice.skin)?.name+' skin unlocked!':''}</small></div><div className={styles.noticeTimer} aria-hidden="true"/><button type="button" aria-label="Dismiss achievement" onClick={()=>dismiss(notice.id)}>×</button></div>}</div>;
}
