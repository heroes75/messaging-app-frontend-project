import SearchComponent from "./SearchComponents";
import styles from '../Styles/NavBar.module.css'
import Favicon from '../../public/favicon.svg?react'
import DefaultImageProfile from '../assets/DefaultImageProfil.png'

function NavBarComponent({user}) {
    return (
        <nav className={styles.nav}>
            <div className={styles.user}>
                <img src={user.profile.imageUrl || DefaultImageProfile} alt="user profile image" className={styles.img} />
                <span className={styles.username}>{user.username}</span>
            </div>
            <Favicon className={styles.favicon} />
            <SearchComponent user={user} />
        </nav>
    );
}

export default NavBarComponent