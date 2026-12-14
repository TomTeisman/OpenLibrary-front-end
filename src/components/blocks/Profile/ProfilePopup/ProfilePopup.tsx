import { useAuth } from "../../../auth/AuthProvider";
import Text from "../../../elements/Text/Text";
import styles from "./ProfilePopup.module.scss";

function ProfilePopup({ open = false }: { open: boolean }) {
    const { logout } = useAuth();
    
    if (open) {
        return (
            <div className={styles.base}>
                <Text className={styles.item} onClick={logout}>Logout</Text>
            </div>
        );
    } else {
        return;
    }    
}

export default ProfilePopup;