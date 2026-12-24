import { useState } from 'react'
import styles from '../../Styles/VideoButton.module.css'
import VideoOn from '../../assets/videoCallIcon2.svg?react'
import VideoOff from '../../assets/VideoCamOff.svg?react'

const VideoButton = ({videoStream, setCallStatus, callStatus}) => {
    const [isVideoOn, setIsVideoOn] = useState(callStatus.videoEnabled)
    const videoButton = () => {
        const copyCallStatus = {...callStatus}
        if (copyCallStatus.videoEnabled) {
            copyCallStatus.videoEnabled = false
            setCallStatus(copyCallStatus)
            setIsVideoOn(copyCallStatus.videoEnabled)
            const tracks = videoStream.getVideoTracks()
            tracks.forEach(track => track.enabled = false)
        } else if(copyCallStatus.videoEnabled === false) {
            copyCallStatus.videoEnabled = true
            setCallStatus(copyCallStatus)
            setIsVideoOn(copyCallStatus.videoEnabled)
            const tracks = videoStream.getVideoTracks()
            tracks.forEach(track => track.enabled = true)
        }
    }
    return (
        <>
            {
                isVideoOn ? <button  onClick={videoButton} className={`${styles.videoOnButton} ${styles.button}`}>
                    <VideoOn className={styles.videoOn} />
                </button> : <button onClick={videoButton} className={`${styles.videoOffButton} ${styles.button}`}>
                    <VideoOff className={styles.videoOff} />
                </button>
            }
        </>
    )
}

export default VideoButton