import React, { useState } from 'react';
import ProductCard from '../ProductCard';
import styles from './ProductList.module.css';

const ProductList = ({ products, title, showSort = false }) => {
  const [displayCount, setDisplayCount] = useState(12); // Начальное количество для отображения

  const displayedProducts = products.slice(0, displayCount);

  return (
    <div className={styles.productList}>
      {title && <h2 className={styles.sectionTitle}>{title}</h2>}
      
      <div className={styles.productsGrid}>
        {displayedProducts.length > 0 ? (
          displayedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className={styles.noProducts}>
            <p>No products found matching your criteria.</p>
          </div>
        )}
      </div>
      
      {displayCount < products.length && (
        <div className={styles.loadMoreContainer}>
          <button 
            className={styles.loadMoreButton}
            onClick={() => setDisplayCount(displayCount + 12)}
          >
            Show more
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductList;