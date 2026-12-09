import styles from "./Header.module.scss";
import Logo from "../Logo/Logo";
import Profile from "../../blocks/Profile/Profile";
import Navigation from "../Navigation/Navigation";

function Header() {
    return (
        <header className={styles.base}>
            <Logo className={styles.logo}/>
            <Navigation />
            <Profile />
        </header>
    )
}

export default Header;