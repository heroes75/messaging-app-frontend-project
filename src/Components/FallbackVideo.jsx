import styles from '../Styles/FallbackVideo.module.css'
import DefaultProfileImage from '../assets/DefaultImageProfil.png'

const FallbackVideo = ({username, profileImage}) => {
    return (
        <div className={styles.box}>
            <img className={styles.img} src={profileImage || DefaultProfileImage} alt={`profile image of ${username}`} />
            <h1 className={styles.username}>{username}</h1>
            <h2 className={styles.status}>User no connected</h2>
        </div>
    )
}

export default FallbackVideo