import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { useCategories } from '../../../hooks/useCategories';
import styles from './Header.module.css';


// Импортируем SVG компоненты
import CartIcon from './CartIcon';
import LogoIcon from './LogoIcon';


const Header = () => {
  const { categories, loading } = useCategories();
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const toggleCategories = () => {
    setIsCategoriesOpen(!isCategoriesOpen);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeAllMenus = () => {
    setIsCategoriesOpen(false);
    setIsMobileMenuOpen(false);
  };

  // Закрываем меню при смене страницы
  useEffect(() => {
    closeAllMenus();
  }, [location.pathname]);

  // Закрываем меню при клике вне его области
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(`.${styles.dropdown}`)) {
        setIsCategoriesOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.headerContent}>
          {/* SVG иконка слева */}
          <div className={styles.leftIcon}>
            <CartIcon />
          </div>

          {/* Навигация по центру */}
          <nav className={`${styles.navigation} ${isMobileMenuOpen ? styles.mobileMenuOpen : ''}`}>
            <button 
              className={styles.mobileMenuToggle}
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              <span className={styles.menuIcon}></span>
            </button>

            <ul className={styles.navList}>
              <li className={styles.navItem}>
                <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&display=swap" rel="stylesheet"></link>
                <NavLink 
                  to="/" 
                  className={({ isActive }) => 
                    isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                  }
                  end
                  onClick={closeAllMenus}
                >
                  Main Page
                </NavLink>
              </li>

              <li className={`${styles.navItem} ${styles.dropdown}`}>
                <div className={styles.dropdownWrapper}>
                  <NavLink
                    to="/categories"
                    className={({ isActive }) => 
                      isActive ? `${styles.navLink} ${styles.active} ${styles.dropdownLink}` : 
                      `${styles.navLink} ${styles.dropdownLink}`
                    }
                    onClick={toggleCategories}
                  >
                    Categories
                  </NavLink>
                  
                  {!loading && categories.length > 0 && (
                    <div className={`${styles.dropdownMenu} ${isCategoriesOpen ? styles.show : ''}`}>
                      {categories.map((category) => (
                        <NavLink
                          key={category.id}
                          to={`/category/${category.id}`}
                          className={styles.dropdownItem}
                          onClick={closeAllMenus}
                        >
                          {category.title}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              </li>

              <li className={styles.navItem}>
                <NavLink 
                  to="/all-products" 
                  className={({ isActive }) => 
                    isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                  }
                  onClick={closeAllMenus}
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
                  onClick={closeAllMenus}
                >
                  All sales
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* SVG лого справа */}
          <div className={styles.rightIcon}>
            <Link to="/cart">
              <LogoIcon />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;