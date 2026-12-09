import clsx from "clsx";
import Text from "../../elements/Text/Text";
import Flex from "../../layout/Flex/Flex";
import styles from "./Profile.module.scss";

type ProfileProps = {
    className?: string;
}

function Profile({className}: ProfileProps) {
    return (
        <Flex direction={"row"} alignItems={"center"} className={clsx(styles.base, className)}>
            <Text as={"span"} className={styles.full_name}>{"Tom Teisman"}</Text>
            <Flex alignItems={"center"} justifyContent={"center"} className={styles.icon}>TT</Flex>
        </Flex>
    );
}

export default Profile;