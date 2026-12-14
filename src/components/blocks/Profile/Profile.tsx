import clsx from "clsx";
import Text from "../../elements/Text/Text";
import Flex from "../../layout/Flex/Flex";
import styles from "./Profile.module.scss";
import { useAuth } from "../../auth/AuthProvider";
import { useState } from "react";
import ProfilePopup from "./ProfilePopup/ProfilePopup";

type ProfileProps = {
    className?: string;
}

function Profile({ className }: ProfileProps) {
    const { user } = useAuth();
    const [open, setOpen] = useState(false);

    function toggleOpen() {
        open ? setOpen(false) : setOpen(true); 
    }

    return (
        <>
            <Flex direction={"row"} alignItems={"center"} className={clsx(styles.base, className)} onClick={toggleOpen}>
                <Text as={"span"} className={styles.full_name}>{user?.name}</Text>
                <Flex alignItems={"center"} justifyContent={"center"} className={styles.icon}>{user?.name[0].toUpperCase()}{user?.name[1]?.toUpperCase()}</Flex>
            </Flex>

            <ProfilePopup open={open} />
        </>
    );
}

export default Profile;