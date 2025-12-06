import React from 'react';
import { Link } from 'react-router-dom';
import ContactInfo from '../../components/common/ContactInfo';
import styles from './NotFoundPage.module.css';
// Импортируем изображение
import errorImage from './404.png';

const NotFoundPage = () => {
  return (
    <div className={styles.notFoundPage}>
      <div className={styles.container}>
        <div className={styles.errorContent}>
          {/* Error Image Section - используем одну картинку */}
          <div className={styles.imgError}>
            <img 
              src={errorImage} 
              alt="404 Error" 
              className={styles.errorImage}
            />
          </div>
          
          {/* Error Message Section */}
          <div className={styles.titleError}>
            <h1 className={styles.errorTitle}>Page Not Found</h1>
            <p className={styles.errorDescription}>
              We're sorry, the page you requested could not be found.<br />
              Please go back to the homepage.
            </p>
            
            <div className={styles.btnError}>
              <Link to="/">
                <button className={styles.homeButton}>Go home</button>
              </Link>
            </div>
          </div>
          
          {/* Contact Information Section */}
          <div className={styles.contactSection}>
            <div className={styles.contactWrapper}>
              <ContactInfo />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;