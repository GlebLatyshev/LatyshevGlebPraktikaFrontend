import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductList from '../../components/products/ProductList';
import ContactInfo from '../../components/common/ContactInfo';
import { useProducts } from '../../hooks/useProducts';
import styles from './CategoryProductsPage.module.css';

const CategoryProductsPage = () => {
  const { id } = useParams();
  const { 
    categoryProducts, 
    currentCategory, 
    loading, 
    error,
    getProductsByCategory 
  } = useProducts();

  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [showDiscounted, setShowDiscounted] = useState(false);
  const [sortOrder, setSortOrder] = useState('default');
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    if (id) {
      getProductsByCategory(id);
    }
  }, [id]);

  useEffect(() => {
    if (categoryProducts && categoryProducts.length > 0) {
      filterAndSortProducts();
    }
  }, [categoryProducts, minPrice, maxPrice, showDiscounted, sortOrder]);

  const filterAndSortProducts = () => {
    let result = [...categoryProducts];

    if (minPrice) {
      const min = parseFloat(minPrice);
      result = result.filter(product => product.price >= min);
    }

    if (maxPrice) {
      const max = parseFloat(maxPrice);
      result = result.filter(product => product.price <= max);
    }

    if (showDiscounted) {
      result = result.filter(product => product.discont_price);
    }

    switch (sortOrder) {
      case 'newest':
        result = result.sort((a, b) => b.id - a.id);
        break;
      case 'price-low-high':
        result = result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high-low':
        result = result.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }

    setFilteredProducts(result);
  };

  return (
    <div className={styles.categoryPage}>
      <div className={styles.container}>
        <div className={styles.productsSection}>
          <h1 className={styles.pageTitle}>
            {currentCategory?.title || currentCategory?.name || 'Category'}
          </h1>
          
          {error && (
            <div className={styles.error}>
              <p>Error loading products</p>
            </div>
          )}
          
          {!loading && !error && categoryProducts && categoryProducts.length > 0 && (
            <div className={styles.sort}>
              <div className={styles.filterPrice}>
                <p>Price</p>
                <input
                  placeholder="from"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  type="number"
                  min="0"
                />
                <input
                  type="number"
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
            </div>
          )}
          
          {loading ? (
            <div className={styles.loading}>Loading products...</div>
          ) : filteredProducts.length > 0 ? (
            <ProductList products={filteredProducts} showSort={false} />
          ) : categoryProducts.length === 0 ? (
            <div className={styles.noProducts}>
              <p>No products found in this category</p>
            </div>
          ) : null}
        </div>
      </div>
      
      <section className={styles.contactSection}>
        <div className={styles.container}>
          <ContactInfo />
        </div>
      </section>
    </div>
  );
};

export default CategoryProductsPage;