import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Navigation.module.css';

const Navigation = () => {
  return (
    <nav className={styles.navigation}>
      <ul className={styles.navList}>
        <li className={styles.navItem}>
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
            }
            end
          >
            Main Page
          </NavLink>
        </li>
        <li className={styles.navItem}>
          <NavLink 
            to="/all-products" 
            className={({ isActive }) => 
              isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
            }
          >
            All products
          </NavLink>
        </li>
        <li className={styles.navItem}>
          <NavLink 
            to="/discounted" 
            className={({ isActive }) => 
              isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
            }
          >
            All sales
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;