import { Link } from 'react-router-dom';
import styles from './menu.module.css';

const Menu = () => {
    return (
        <nav className={styles.menu}>
            <img src='/Logo.svg' alt='Logo de Clase' className={styles.logo} />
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
            <button className={styles.repButton}>Rep</button>
        </nav>
    );
};

export default Menu;