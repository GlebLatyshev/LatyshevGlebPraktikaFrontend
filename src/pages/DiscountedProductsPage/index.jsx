import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductList from '../../components/products/ProductList';
import ContactInfo from '../../components/common/ContactInfo';
import { useProducts } from '../../hooks/useProducts';
import styles from './DiscountedProductsPage.module.css';

const DiscountedProductsPage = () => {
  const { products, loading, getAllProducts } = useProducts();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: ''
  });
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortOrder, setSortOrder] = useState('default');

  useEffect(() => {
    getAllProducts();
  }, []);

  useEffect(() => {
    // Фильтруем только товары со скидкой
    let result = products.filter(product => product.discont_price > 0 && product.discont_price < product.price);

    // Фильтрация по цене (используем discont_price для товаров со скидкой)
    if (minPrice) {
      result = result.filter(product => product.discont_price >= parseFloat(minPrice));
    }
    if (maxPrice) {
      result = result.filter(product => product.discont_price <= parseFloat(maxPrice));
    }

    // Сортировка
    result.sort((a, b) => {
      const priceA = a.discont_price;
      const priceB = b.discont_price;
      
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
  }, [products, minPrice, maxPrice, sortOrder]);

  const resetFilters = () => {
    setMinPrice('');
    setMaxPrice('');
    setSortOrder('default');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Discount request submitted!');
    setFormData({ name: '', phone: '', email: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className={styles.discountedPage}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.mainSection}>
            <div className={styles.salesSection}>
              <h1 className={styles.pageTitle}>Discounted items</h1>
              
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
              
              {loading ? (
                <div className={styles.loading}>Loading discounted items...</div>
              ) : (
                <ProductList 
                  products={filteredProducts} 
                  title=""
                  showSort={false}
                />
              )}
              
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

export default DiscountedProductsPage;