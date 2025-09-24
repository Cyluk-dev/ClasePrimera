import styles from './menu.module.css';

const Menu = () => {
    return (
        <nav className={styles.menu}>
            <ul className={styles.menuList}>
                <li className={styles.menuItem}>
                    <a href='#Home' className={styles.menuLink}>Home</a>
                </li>
                <li className={styles.menuItem}>
                    <a href='#Us' className={styles.menuLink}>Us</a>
                </li>
                <li className={styles.menuItem}>
                    <a href='#Blog' className={styles.menuLink}>Blog</a>
                </li>
            </ul>
        </nav>
    );
};

export default Menu;