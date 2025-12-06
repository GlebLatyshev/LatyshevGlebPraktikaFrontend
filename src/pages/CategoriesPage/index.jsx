import React from 'react';
import { Link } from 'react-router-dom';
import ContactInfo from '../../components/common/ContactInfo';
import styles from './CategoriesPage.module.css';

const CategoriesPage = () => {
  const categories = [
    {
      id: 1,
      name: 'Fertilizer',
      image: 'http://localhost:3333/category_img/HomeCatigories1.png'  
    },
    {
      id: 2,
      name: 'Protective products and septic tanks',
      image: 'http://localhost:3333/category_img/HomeCatigories2.png'
    },
    {
      id: 3,
      name: 'Planting material',
      image: 'http://localhost:3333/category_img/HomeCatigories3.png'
    },
    {
      id: 4,  
      name: 'Tools and equipment',
      image: 'http://localhost:3333/category_img/HomeCatigories4.png'
    },
    {
      id: 5,
      name: 'Pots and planters',
      image: 'http://localhost:3333/category_img/HomeCatigories5.png'
    }
  ];

  return (
    <div className={styles.homePage}>
      <section className={styles.categoriesSection}>
        <div className={styles.container}>
          <div className={styles.categoriesHeader}>
            <h2 className={styles.categoriesTitle}>Categories</h2>
            <div className={styles.categoriesHeaderLine}></div>
          </div>
          
          <div className={styles.categoriesRow}>
            {categories.map((category) => (
              <Link 
                key={category.id} 
                to={`/category/${category.id}`}
                className={styles.categoryCard}
              >
                <div className={styles.categoryImageContainer}>
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className={styles.categoryImage}
                  />
                </div>
                <h3 className={styles.categoryName}>{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.contactSection}>
        <div className={styles.container}>
          <ContactInfo />
        </div>
      </section>
    </div>
  );
};

export default CategoriesPage;