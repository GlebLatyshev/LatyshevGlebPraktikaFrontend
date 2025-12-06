import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import styles from './HomePage.module.css';
import heroImage from './img.png';
import discountFormImage from './discount-form-image.png';
import ContactInfo from '../../components/common/ContactInfo';

const HomePage = () => {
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
    }
  ];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: ''
  });

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDiscountedProducts();
  }, []);

  const fetchDiscountedProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:3333/products/all');
      
      // Фильтруем товары со скидкой и сортируем по убыванию цены
      const discounted = response.data
        .filter(product => product.discont_price)
        .sort((a, b) => {
          const priceA = a.discont_price || a.price;
          const priceB = b.discont_price || b.price;
          return priceB - priceA; // По убыванию
        })
        .slice(0, 4); // Изменено: Берем первые 4 самых дорогих со скидкой
      
      setProducts(discounted);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:3333/sale/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      console.log('Response from backend:', data);
      
      setFormData({
        name: '',
        phone: '',
        email: ''
      });
      
      alert('Thank you! Your discount request has been submitted.');
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Something went wrong. Please try again.');
    }
  };

  const handleAddToCart = (product) => {
    console.log('Added to cart:', product);
    alert(`${product.title} added to cart!`);
  };

  return (
    <div className={styles.homePage}>
      {/* Hero Section */}
      <section 
        className={styles.hero}
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Amazing Discounts <br />on Garden Products!</h1>
            <Link to="/discounted" className={styles.heroButton}>
              Check out
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className={styles.categoriesSection}>
        <div className={styles.container}>
          <div className={styles.categoriesHeader}>
            <h2 className={styles.categoriesTitle}>Categories</h2>
            <div className={styles.categoriesHeaderLine}></div>
            <Link to="/categories" className={styles.allCategoriesButton}>
              All categories
            </Link>
          </div>
          <div className={styles.categoriesRow}>
            {categories.map((category) => (
              <div key={category.id} className={styles.categoryCard}>
                <div className={styles.categoryImageContainer}>
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className={styles.categoryImage}
                  />
                </div>
                <h3 className={styles.categoryName}>{category.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discount Form Section */}
      <section className={styles.discountSection}>
        <div className={styles.container}>
          <div className={styles.discountContainer}>
            <h2 className={styles.discountTitle}>5% off on the first order</h2>
            <div className={styles.discountContent}>
              <div className={styles.discountImageContainer}>
                <img 
                  src={discountFormImage} 
                  alt="Garden products discount" 
                  className={styles.discountImage}
                />
              </div>
              <form className={styles.discountForm} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={styles.formInput}
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={styles.formInput}
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={styles.formInput}
                    required
                  />
                </div>
                <button type="submit" className={styles.discountButton}>
                  Get a discount
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Product Section - 4 Discounted Products */}
      <section className={styles.productsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Sale</h2>
            <div className={styles.headerLine}></div>
            <Link to="/discounted" className={styles.viewAllButton}>
              All sales
            </Link>
          </div>
          
          <div className={styles.productsRow}>
            {loading ? (
              <div className={styles.loading}>Loading products...</div>
            ) : products.length === 0 ? (
              <div className={styles.noProducts}>No discounted products available</div>
            ) : (
              <div className={styles.productsGrid}>
                {products.map((product) => {
                  const discount = product.discont_price 
                    ? Math.round((1 - product.discont_price / product.price) * 100)
                    : null;
                  
                  return (
                    <div key={product.id} className={styles.productCardHome}>
                      {discount && (
                        <div className={styles.discountBadgeHome}>{discount}%</div>
                      )}
                      
                      <div className={styles.productCardImage}>
                        {product.image ? (
                          <img 
                            src={`http://localhost:3333/${product.image}`} 
                            alt={product.title}
                          />
                        ) : (
                          <div></div>
                        )}
                      </div>
                      
                      <div className={styles.productCardInfo}>
                        <h3 className={styles.productCardTitle}>{product.title}</h3>
                        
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
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className={styles.contactSection}>
        <div className={styles.container}>
          <ContactInfo />
        </div>
      </section>
    </div>
  );
};

export default HomePage;