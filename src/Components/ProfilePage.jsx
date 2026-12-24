import { useEffect, useRef, useState } from "react";
import { useOutletContext, useParams } from "react-router";
import styles from '../Styles/ProfilePage.module.css'
import DefaultImageProfile from '../assets/DefaultImageProfil.png'
import EditProfileIcon from '../assets/EditProfileIcon.svg?react'
// import AddImageProfileIcon from '../assets/addImageProfile.svg?react'
import AddImageProfileIconPlain from '../assets/ImageprofileIconPlain.svg?react'

const url = `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/upload/`

export default function ProfilePage() {
    const [bio, setBio] = useState('')
    const [lastName, setLastName] = useState('')
    const [firstName, setFirstName] = useState('')
    const [imgProfile, setImgProfile] = useState('')
    const [username, setUsername] = useState('')
    const [bioInput, setBioInput] = useState(bio)
    const [lastNameInput, setLastNameInput] = useState(firstName)
    const [firstNameInput, setFirstNameInput] = useState(lastName)
    const [imgProfileInput, setImgProfileInput] = useState(imgProfile)
    const [isYourProfile, setIsYourProfile] = useState(false)
    const [msgError, setMsgError] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [isError, setIsError] = useState(false)
    const [statusUpdate , setStatusUpdate] = useState(false)
    const {user, setUser} = useOutletContext()
    // console.log('user:', user)
    const dialog = useRef()
    const {profileId} = useParams()
    const imageTypes = [
        "image/apng",
        "image/bmp",
        "image/gif",
        "image/jpeg",
        "image/pjpeg",
        "image/png",
        "image/svg+xml",
        "image/tiff",
        "image/webp",
        "image/x-icon",
    ];

    useEffect(() => {
        console.log('profileId:', profileId)
        fetch(`${import.meta.env.VITE_API_URL}/profile/${profileId}`, {
            method: 'GET',
            headers: {
                authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })
            .then(res => res.json())
            .then(res => {
                if (res.profile) {
                    console.log('res.profile:', res.profile)
                    setBio(res.profile.bio)
                    setBioInput(res.profile.bio)
                    setFirstName(res.profile.firstName)
                    setFirstNameInput(res.profile.firstName)
                    setLastName(res.profile.lastName)
                    setLastNameInput(res.profile.lastName)
                    setImgProfile(res.profile.imageUrl)
                    setIsYourProfile(res.isYourProfile)
                    setUsername(res.profile.user.username)
                }
            })
            .catch(error => {
                console.error(error)
                setIsError(true)
            })
            .finally(() => setIsLoading(false))
    },[profileId])


    function ShowDialog() {
        setBioInput(bio)
        setFirstNameInput(firstName)
        setLastNameInput(lastName)
        console.log('imgProfile:', imgProfile)
        setImgProfileInput(imgProfile)
        dialog.current.showModal()
    }

    function closeDialog() {
        
        dialog.current.close()
    }

    async function handleEdit() {
        const copyMsgError = []
        if (typeof bioInput !== 'string') {
            return setMsgError(copyMsgError.concat(['your bio must be a string']))
        } else if(typeof firstNameInput !== 'string') {
            return setMsgError(copyMsgError.concat(['your first name must be a string']))
        }else if(typeof lastName !== 'string') {
            return setMsgError(copyMsgError.concat(['your first name must be a string']))
        }
        setBio(bioInput)
        setFirstName(firstNameInput)
        setLastName(lastNameInput)
        const formData = new FormData()
        let imageUrl = imgProfileInput
        if(typeof imgProfileInput === 'object') {
            if(!imageTypes.includes(imgProfileInput.type)) {
                console.log('imgProfileInput:', imgProfileInput)
                console.log('imgProfileInput.type:', imgProfileInput.type)
                return setMsgError(copyMsgError.concat(['this image type is not allowed']))
             } else if(imgProfileInput.size > 50 * 1e6) {
                return setMsgError(copyMsgError.concat(['this image size is exceeded']))
             }
            formData.append('file', imgProfileInput)
            formData.append('upload_preset', import.meta.env.VITE_UPLOAD_PRESET)
            formData.append('asset_folder', '/profile_image')
            // formData.append('folder', 'messaging_app/profile_image')
            const response = await fetch(url, {
                method: "POST",
                body: formData,
            });
            const image = await response.json()
            console.log('image:', image)
            imageUrl = image.url;
        }
        
        console.log('imageUrl:', imageUrl)
        fetch(`${import.meta.env.VITE_API_URL}${window.location.pathname}`, {
            method: 'PUT',
            headers: {
                'Content-type': 'application/json',
                authorization: `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({firstName: firstNameInput, lastName: lastNameInput, bio: bioInput, imageUrl })
        })
            .then(res => res.json())
            .then(res => {
                if(res.profile){
                    setImgProfile(imageUrl)
                    setUser({...user, profile: {...user.profile, imageUrl} })
                    return setStatusUpdate(true)
                }
            })
            .catch(error => {
                console.error(error)
                setStatusUpdate(false)
            })
        closeDialog()
    }

    function handleImageProfileInput(e) {
        setImgProfileInput(e.target.files[0])
        console.log('typeof e.target.files[0]:', typeof e.target.files[0])
        console.log('e.target.files[0]:', e.target.files[0])
    }

    if(isLoading) return <h1>Loading spinner</h1>
    if(isError) return <h1>Unexpected error</h1>

    return (
        <div className={styles.profileContainer}>
            <dialog className={styles.dialog} aria-label="dialog" ref={dialog}>
            <ul className={styles.errorContainer}>
                {
                    msgError.map(error => <li className={styles.listError}>{error}</li>)
                }
            </ul>
                <div className={styles.dialogSubContainer}>
                    <label className={styles.imageLabel} htmlFor="img">
                        <img className={styles.imageProfile} src={!imgProfileInput ? DefaultImageProfile : typeof imgProfileInput === 'object' ?  URL.createObjectURL(imgProfileInput) : imgProfileInput} alt="Image profile" />
                        {/* <AddImageProfileIcon className={styles.addImageProfileIcon} /> */}
                        <AddImageProfileIconPlain className={styles.addImageProfileIcon} />
                    </label>
                    <input onChange={handleImageProfileInput} className={styles.imageInput} type="file" name="img" id="img" />
                    <label className={styles.firstNameLabel} htmlFor="firstName">First Name:</label>
                    <input className={styles.firstNameInput} placeholder="first name" value={firstNameInput} onChange={(e) => setFirstNameInput(e.target.value)} type="text" name="firstName" id="firstName"  />
                    <label className={styles.lastNameLabel} htmlFor="lastName">Last Name:</label>
                    <input className={styles.lastNameInput} value={lastNameInput} onChange={(e) => setLastNameInput(e.target.value)} type="text" name="lastName" id="lastName"  />
                    <label className={styles.bioLabel} htmlFor="bio">Bio:</label>
                    <textarea className={styles.bioInput} rows={7} value={bioInput} onChange={(e) => setBioInput(e.target.value)} type="text" name="bio" id="bio"></textarea>
                    <div className={styles.buttonContainer}>
                        <button className={styles.buttonCancel} onClick={closeDialog}>Cancel</button>
                        <button className={styles.buttonSubmit} onClick={handleEdit}>Submit</button>
                    </div>
                </div>
            </dialog>
            <div className={styles.profile}>
                <div style={{display: statusUpdate ? 'block' : 'none'}}>{statusUpdate? 'Your profile is updated' : 'Your profile is not updated'}</div>
                <div><img className={styles.imageProfile} src={imgProfile || DefaultImageProfile} alt="Image profile" /></div>
                <div className={styles.username}>@{username}</div>
                <div className={styles.names}>
                    <div className="firstNameContainer"><span data-testid='firstName' className="firstName"><span>{firstName}</span></span></div>
                    <div className="lastNameContainer"><span data-testid='lastName' className="lastName">{lastName}</span></div>
                </div>
                <div className={styles.bioContainer}><span>Bio: </span><p className={styles.bio} data-testid='bio'>{bio}</p></div>
                {isYourProfile && <button className={styles.editProfileButton} onClick={ShowDialog}><EditProfileIcon className={styles.EditProfileIcon} /></button>}
            </div>
        </div>
    )
}