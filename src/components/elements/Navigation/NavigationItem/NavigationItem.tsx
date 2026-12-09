import clsx from "clsx";
import { NavLink } from "react-router-dom";
import styles from "./NavigationItem.module.scss";

type NavigationItemProps = {
    to: string;
    children: string;
} & React.ComponentPropsWithRef<typeof NavLink>;

function NavigationItem({to, children}: NavigationItemProps) {
    return (
        <NavLink to={to} className={({isActive}) => (clsx(styles.base, isActive && styles.active))} data-text={children}>
            {children}
        </NavLink>
    );
}

export default NavigationItem;