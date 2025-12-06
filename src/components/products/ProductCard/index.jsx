import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../../hooks'; // Добавляем импорт корзины
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
  const [isAdded, setIsAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  // Используем хук корзины
  const { addItem } = useCart();

  const handleAddToCart = () => {
    // Добавляем товар в корзину
    addItem(product, 1);
    
    // Показываем состояние "Added"
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const discount = product.discont_price 
    ? Math.round((1 - product.discont_price / product.price) * 100)
    : null;

  return (
    <div 
      className={styles.productCardHome}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {discount && (
        <div className={styles.discountBadgeHome}>-{discount}%</div>
      )}
      
      <div className={styles.productCardImage}>
        {product.image ? (
          <img 
            src={`http://localhost:3333/${product.image}`} 
            alt={product.title}
          />
        ) : (
          <div style={{ backgroundColor: '#f5f5f5', width: '100%', height: '100%' }}></div>
        )}
        
        <button
          className={`${styles.productCardButton} ${
            isAdded ? styles.added : ''
          } ${isHovered ? styles.visible : ''}`}
          onClick={handleAddToCart}
          disabled={isAdded}
        >
          {isAdded ? 'Added' : 'Add to cart'}
        </button>
      </div>
      
      <div className={styles.productCardInfo}>
        <h3 className={styles.productCardTitle}>
          <Link to={`/product/${product.id}`} style={{ color: '#282828', textDecoration: 'none' }}>
            {product.title}
          </Link>
        </h3>
        
        <div className={styles.productCardPrice}>
          {product.discont_price ? (
            <>
              <span className={styles.currentPrice}>${product.discont_price}</span>
              <span className={styles.oldPrice}>${product.price}</span>
            </>
          ) : (
            <span className={styles.currentPrice}>${product.price}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;