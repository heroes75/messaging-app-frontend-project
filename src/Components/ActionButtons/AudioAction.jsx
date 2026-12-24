import { useState } from 'react'
import styles from '../../Styles/AudioAction.module.css'
import MicOn from '../../assets/MicOpen.svg?react'
import MicOff from '../../assets/MicOff.svg?react'


const AudioButton = ({callStatus, setCallStatus, videoStream}) => {
    const [isMicOpen, setIsMicOpen] = useState(callStatus.audioEnabled)
    const audioButton = () => {
        const tracks = videoStream.getAudioTracks()
        console.log('tracks before modify:', tracks)
        const copyCallStatus = {...callStatus}
        console.log('copyCallStatus:', copyCallStatus)
        if (callStatus.audioEnabled === false) {
            copyCallStatus.audioEnabled = true
            setCallStatus(copyCallStatus)
            setIsMicOpen(callStatus.audioEnabled)
            const tracks = videoStream.getAudioTracks()
            tracks.forEach(t =>t.enabled = true);
            console.log('tracks after modify:', tracks)
        } else if (callStatus.audioEnabled === true) {
            copyCallStatus.audioEnabled = false
            setCallStatus(copyCallStatus)
            setIsMicOpen(callStatus.audioEnabled)
            const tracks = videoStream.getAudioTracks()
            tracks.forEach(t =>t.enabled = false);
            console.log('tracks after modify:', tracks)
        }
    } 
    return (
        <>
            {
                isMicOpen ? (<button onClick={audioButton} className={`${styles.button} ${styles.MicOnButton}`}>
                    <MicOn className={styles.MicOn} />
                </button>) : (<button onClick={audioButton} className={`${styles.button} ${styles.MicOffButton}`}>
                    <MicOff className={styles.MicOff} />
                </button>)
            }
        </>
    )
}

export default AudioButton