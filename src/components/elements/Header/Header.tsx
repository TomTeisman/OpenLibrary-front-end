import styles from "./Header.module.scss";
import Logo from "../Logo/Logo";
import Profile from "../../blocks/Profile/Profile";
import Navigation from "../Navigation/Navigation";
import clsx from "clsx";

export type HeaderProps = {
    type: 'full' | 'minimal';
}

function Header({ type = 'full' }: HeaderProps) {
    if (type == 'full') {
        return (
            <header className={clsx(styles.base, styles.full)}>
                <Logo className={styles.logo} />
                <Navigation />
                <Profile />
            </header>
        )
    } else {
        return (
            <header className={styles.base}>
                <Logo className={styles.logo} />
            </header>
        )
    }
}

export default Header;