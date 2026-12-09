import NavigationItem from "./NavigationItem/NavigationItem";
import styles from "./Navigation.module.scss";

const navigationItems = [
    {
        "label": "My library",
        "location": "/"
    },
    {
        "label": "Whishlist",
        "location": "/wishlist"
    },
    {
        "label": "My account",
        "location": "/account"
    }
]

function Navigation() {

    return (
        <nav className={styles.base}>
            {navigationItems.map((navigationItem, index) => (
                <NavigationItem key={index} to={navigationItem.location}>{navigationItem.label}</NavigationItem>
            ))}
        </nav>
    );
}

export default Navigation;