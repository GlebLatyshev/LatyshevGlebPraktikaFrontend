import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useProducts } from '../../hooks/useProducts';
import { useCart } from '../../hooks/useCart'; // Добавляем импорт корзины
import ContactInfo from '../../components/common/ContactInfo';
import styles from './ProductDetailPage.module.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { currentProduct, loading, getProductById } = useProducts();
  const [isAdded, setIsAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  
  // Используем хук корзины
  const { addItem } = useCart();

  useEffect(() => {
    if (id) {
      getProductById(id);
    }
  }, [id]);

  const handleAddToCart = () => {
    // Добавляем товар в корзину с выбранным количеством
    addItem(currentProduct, quantity);
    
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const incrementQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decrementQuantity = () => {
    setQuantity(prev => Math.max(1, prev - 1));
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loading}>Loading product...</div>
      </div>
    );
  }

  if (!currentProduct) {
    return (
      <div className={styles.errorContainer}>
        <div className={styles.error}>Product not found</div>
      </div>
    );
  }

  const discount = currentProduct.discont_price 
    ? Math.round((1 - currentProduct.discont_price / currentProduct.price) * 100)
    : null;

  return (
    <div className={styles.productDetailPage}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.productSection}>
            <div className={styles.productContainer}>
              <div className={styles.productImages}>
                <div className={styles.mainImage}>
                  {currentProduct.image ? (
                    <img 
                      src={`http://localhost:3333/${currentProduct.image}`} 
                      alt={currentProduct.title}
                    />
                  ) : (
                    <div className={styles.placeholder}>🪴</div>
                  )}
                </div>
              </div>

              <div className={styles.productDetails}>
                <h1 className={styles.productTitle}>{currentProduct.title}</h1>
                
                <div className={styles.priceSection}>
                  <div className={styles.priceContainer}>
                    <div className={styles.priceLeft}>
                      <div className={styles.currentPrice}>${currentProduct.discont_price || currentProduct.price}</div>
                    </div>
                    
                    {currentProduct.discont_price && (
                      <div className={styles.priceRight}>
                        <div className={styles.discountBadge}>-{discount}%</div>
                        <div className={styles.oldPrice}>${currentProduct.price}</div>
                      </div>
                    )}
                  </div>
                </div>

                <div className={styles.addToCartRow}>
                  <div className={styles.quantityContainer}>
                    <div className={styles.quantityControls}>
                      <button 
                        onClick={decrementQuantity}
                        className={styles.quantityButton}
                      >
                        -
                      </button>
                      <span className={styles.quantityValue}>{quantity}</span>
                      <button 
                        onClick={incrementQuantity}
                        className={styles.quantityButton}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button 
                    className={`${styles.addToCartButton} ${isAdded ? styles.added : ''}`}
                    onClick={handleAddToCart}
                    disabled={isAdded}
                  >
                    {isAdded ? 'Added' : 'Add to cart'}
                  </button>
                </div>

                <div className={styles.description}>
                  <h3>Description</h3>
                  <p>{currentProduct.description || 'No description available.'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.sidebar}>
            <ContactInfo />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;