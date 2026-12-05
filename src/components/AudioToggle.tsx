import {UiIcon} from './UiIcon';
import {usePreferences} from '../state/preferences';
import {purrAudio} from '../core/audio/AudioManager';
import styles from '../styles/App.module.css';
export function AudioToggle(){const muted=usePreferences(s=>s.muted);function toggle(){usePreferences.getState().toggle();purrAudio.setMuted(usePreferences.getState().muted);}return <button type="button" className={styles.audioToggle} data-muted={muted} onClick={toggle} aria-label={muted?'Unmute purring':'Mute purring'} aria-pressed={muted} title={muted?'Unmute purring':'Mute purring'}><UiIcon name="sound-icon"/>{muted&&<span className={styles.muteSlash} aria-hidden="true"/>}</button>;}
