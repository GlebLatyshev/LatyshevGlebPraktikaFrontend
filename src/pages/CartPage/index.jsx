import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import ContactInfo from '../../components/common/ContactInfo';
import styles from './CartPage.module.css';

const CartPage = () => {
  const { items, total, removeItem, updateItemQuantity } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleIncrement = (itemId) => {
    const item = items.find((item) => item.id === itemId);
    if (item) {
      updateItemQuantity(itemId, item.quantity + 1);
    }
  };

  const handleDecrement = (itemId) => {
    const item = items.find((item) => item.id === itemId);
    if (item && item.quantity > 1) {
      updateItemQuantity(itemId, item.quantity - 1);
    }
  };

  const handleRemove = (itemId) => {
    removeItem(itemId);
  };

  const closeModal = () => {
    setIsSubmitted(false);
  };

  // Модальное окно подтверждения заказа
  if (isSubmitted) {
    return (
      <div className={styles.modalOverlay}>
        <div className={styles.modalContent}>
          <button 
            className={styles.modalClose}
            onClick={closeModal}
            aria-label="Close modal"
          >
            ✕
          </button>
          
          <h2>Congratulations!</h2>
          <div className={styles.modalText}>
            <p>
              Your order has been successfully placed <br /> on the website. <br /> <br />
              A manager will contact you shortly <br />to confirm your order.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Если корзина пуста
  if (items.length === 0) {
    return (
      <div className={styles.cartPage}>
        <div className={styles.container}>
          <div className={styles.cartSection}>
            <div className={styles.cartHeader}>
              <h2 className={styles.cartTitle}>Shopping cart</h2>
              <div className={styles.cartHeaderLine}></div>
              <Link to="/all-products" className={styles.backToStoreButton}>
                Back to the store
              </Link>
            </div>
            
            <div className={styles.emptyCartContent}>
              <p className={styles.emptyCartText}>
                Looks like you have no items in your basket currently.
              </p>
              <Link to="/all-products" className={styles.continueShoppingButton}>
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
        
        {/* Contact Section */}
        <section className={styles.contactSection}>
          <div className={styles.container}>
            <ContactInfo />
          </div>
        </section>
      </div>
    );
  }

  // Если в корзине есть товары
  return (
    <div className={styles.cartPage}>
      <div className={styles.container}>
        {/* Хедер корзины */}
        <div className={styles.cartHeader}>
          <h1 className={styles.cartTitle}>Shopping cart</h1>
          <div className={styles.cartHeaderLine}></div>
          <Link to="/all-products" className={styles.backToStoreButton}>
            Back to the store
          </Link>
        </div>

        <div className={styles.basketContainer}>
          <div className={styles.cartItems}>
            {items.map((item) => (
              <div key={item.id} className={styles.cartItem}>
                <img
                  src={`http://localhost:3333/${item.image}`}
                  alt={item.title}
                  className={styles.itemImage}
                />
                <div className={styles.itemInfo}>
                  <div className={styles.itemhead}>
                    <h3>{item.title}</h3>
                    <button
                      onClick={() => handleRemove(item.id)}
                      className={styles.itemRemove}
                      aria-label="Remove item"
                    >
                      X
                    </button>
                  </div>
                  <div className={styles.itemDetails}>
                    <span className={styles.itemName}>
                      <button 
                        onClick={() => handleDecrement(item.id)}
                        className={styles.quantityButton}
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <div className={styles.count}>
                        <p>{item.quantity}</p>
                      </div>
                      <button 
                        onClick={() => handleIncrement(item.id)}
                        className={styles.quantityButton}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </span>
                    <span className={styles.itemPrice}>
                      ${((item.discont_price || item.price) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.orderDetails}>
            <h2>Order Details</h2>
            <div className={styles.itemCount}>
              <p>{totalItems} items</p>
            </div>
            <div className={styles.totalPrice}>
              <p>Total</p>
              <h1>${total.toFixed(2)}</h1>
            </div>

            <div className={styles.containerFeedback}>
              <div className={styles.feedback}>
                <form onSubmit={handleSubmit}>
                  <input 
                    type="text" 
                    placeholder="Name" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required 
                  />
                  <input 
                    type="tel" 
                    placeholder="Phone number" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required 
                  />
                  <input 
                    type="email" 
                    placeholder="Email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required 
                  />
                  <button type="submit">
                    Order
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Contact Section */}
      <section className={styles.contactSection}>
        <div className={styles.container}>
          <ContactInfo />
        </div>
      </section>
    </div>
  );
};

export default CartPage;