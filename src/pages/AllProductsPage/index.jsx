import React, { useEffect, useState } from 'react';
import ProductList from '../../components/products/ProductList';
import ContactInfo from '../../components/common/ContactInfo';
import { useProducts } from '../../hooks/useProducts';
import styles from './AllProductsPage.module.css';

const AllProductsPage = () => {
  const { products, loading, getAllProducts } = useProducts();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [showDiscounted, setShowDiscounted] = useState(false);
  const [sortOrder, setSortOrder] = useState('default');

  useEffect(() => {
    getAllProducts();
  }, []);

  useEffect(() => {
    let result = [...products];

    // Фильтрация по цене
    if (minPrice) {
      result = result.filter(product => product.price >= parseFloat(minPrice));
    }
    if (maxPrice) {
      result = result.filter(product => product.price <= parseFloat(maxPrice));
    }

    // Фильтрация по скидке - ключевое изменение!
    if (showDiscounted) {
      result = result.filter(product => product.discont_price > 0 && product.discont_price < product.price);
    }

    // Сортировка
    result.sort((a, b) => {
      const priceA = a.discont_price > 0 ? a.discont_price : a.price;
      const priceB = b.discont_price > 0 ? b.discont_price : b.price;
      
      if (sortOrder === 'price-low-high') {
        return priceA - priceB;
      } else if (sortOrder === 'price-high-low') {
        return priceB - priceA;
      } else if (sortOrder === 'newest') {
        return b.id - a.id;
      }
      return 0; // default
    });

    setFilteredProducts(result);
  }, [products, minPrice, maxPrice, showDiscounted, sortOrder]);

  const resetFilters = () => {
    setMinPrice('');
    setMaxPrice('');
    setShowDiscounted(false);
    setSortOrder('default');
  };

  return (
    <div className={styles.allProductsPage}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.productsSection}>
            <h1 className={styles.pageTitle}>All Products</h1>
            
            {/* Компонент сортировки и фильтрации */}
            <div className={styles.sort}>
              <div className={styles.filterPrice}>
                <p>Price</p>
                <input
                  placeholder="from"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  maxLength={6}
                  type="number"
                  min="0"
                />
                <input
                  type="number"
                  maxLength={6}
                  placeholder="to"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  min="0"
                />
              </div>

              <div className={styles.filterDiscount}>
                <p>Discounted items</p>
                <input
                  type="checkbox"
                  style={{accentColor: '#339933'}}
                  checked={showDiscounted}
                  onChange={(e) => setShowDiscounted(e.target.checked)}
                />
              </div>

              <div className={styles.sorted}>
                <p>Sorted</p>
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                >
                  <option value="default">By default</option>
                  <option value="newest">Newest</option>
                  <option value="price-low-high">Price: low-high</option>
                  <option value="price-high-low">Price: high-low</option>
                </select>
              </div>

              <button className={styles.resetFilters} onClick={resetFilters}>
                Reset
              </button>
            </div>
            
            {loading ? (
              <div className={styles.loading}>Loading products...</div>
            ) : (
              <ProductList 
                products={filteredProducts} 
                showSort={false} 
              />
            )}
          </div>
          
          <div className={styles.sidebar}>
            <ContactInfo />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllProductsPage;