import { Link } from 'react-router-dom';
import styles from './menu.module.css';

const Menu = () => {
    return (
        <nav className={styles.menu}>
            <ul className={styles.menuList}>
                <li className={styles.menuItem}>
                    <Link to='/' className={styles.menuLink}>Home</Link>
                </li>
                <li className={styles.menuItem}>
                    <Link to='/blog' className={styles.menuLink}>Blog</Link>
                </li>
                <li className={styles.menuItem}>
                    <Link to='/us' className={styles.menuLink}>Us</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Menu;