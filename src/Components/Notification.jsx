import {useState, useEffect} from "react";
import socket from "../socket";
import { useOutletContext } from "react-router";
import styles from "../Styles/Notification.module.css"
import { differenceInCalendarDays, format, formatDistanceToNowStrict } from "date-fns";

export default function Notifications() {
    const [notifications, setNotifications] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [isError, setIsError] = useState(false)
    const {user, setUser} = useOutletContext()
    const bearer = `Bearer ${localStorage.getItem('token')}`

    useEffect(() => {
        socket.connect()
        const updateNotification = notification => {
            console.log('notification:', notification)
            setNotifications(notifications => [notification].concat(notifications))
        }
        socket.on('notifications', updateNotification)

        return () => {
            socket.disconnect()
            socket.off('notifications', updateNotification)
        }
    }, [])
    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/notification`, {
            method: 'GET',
            headers: {
                authorization: bearer,
            }
        })
        .then(res => res.json())
        .then(res => {
            console.log('res.notifications:', res.notifications)
            setNotifications(res.notifications)
            setUser(user => ({...user, notifications}))
        })
        .catch(err => {
            console.error(err)
            setIsError(err)
        })
        .finally(() => setIsLoading(false))
    }, [])

    function deleteNotification(key) {
        fetch(`${import.meta.env.VITE_API_URL}/notification/${key}`, {
            method: 'delete',
            headers: {
                authorization: bearer
            }
        }).then(res => {
            return res.json()
        }).then(res => {
            setNotifications(notifications.filter(notification => notification.id !== res.msg.id))
            console.log(res.msg)
        })
    }

    function deleteAllNotifications() {
        setNotifications([])
        fetch(`${import.meta.env.VITE_API_URL}/notification/`, {
            method: 'DELETE',
            headers: {
                authorization: bearer
            }
        }).then(res => res.json())
          .then(res => {
            console.log('res:', res.notifications)

          })  
    }

    if(isLoading) return <h1>Loading spinner...</h1>
    if(isError) return <h1>{isError.message}</h1>

    return (
        <div className={styles.notificationsContainer}>
            <button onClick={deleteAllNotifications} className={styles.deleteAllNotificationButton}>
                Delete All
            </button>
            <p style={{textAlign: 'center'}}>you have {notifications.length} notifications</p> 
            <ul>
                {notifications.map((notification) => (
                    <li className={styles.notification} key={notification.id}>
                        <span className={styles.message}>{notification.notification.replace(/REQ_UID2|REQ_UID1/, 'PENDING')}</span>{" "}
                        <span>
                            <button onClick={() => deleteNotification(notification.id)} className={styles.deleteNotification}>
                                Delete
                            </button>
                        </span>{" "}
                        <span className={styles.date}>
                            {differenceInCalendarDays(new Date(), new Date(notification.createdAt)) <= 5 ? formatDistanceToNowStrict(new Date(new Date(notification.createdAt)), {addSuffix: true}) : format(notification.createdAt, 'PPPPp')}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}