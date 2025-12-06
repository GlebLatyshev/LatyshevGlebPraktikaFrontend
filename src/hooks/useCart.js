import { useSelector, useDispatch } from 'react-redux';
import {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  getCartTotal,
  getCartItemsCount,
} from '../store/slices/cartSlice';

export const useCart = () => {
  const dispatch = useDispatch();
  const { items, total, count } = useSelector((state) => state.cart);

  const addItem = (product, quantity = 1) => {
    dispatch(addToCart({ product, quantity }));
  };

  const removeItem = (productId) => {
    dispatch(removeFromCart(productId));
  };

  const updateItemQuantity = (productId, quantity) => {
    dispatch(updateQuantity({ id: productId, quantity }));
  };

  const clearAll = () => {
    dispatch(clearCart());
  };

  const calculateTotal = () => {
    dispatch(getCartTotal());
  };

  const getItemCount = () => {
    dispatch(getCartItemsCount());
  };

  return {
    items,
    total,
    count,
    addItem,
    removeItem,
    updateItemQuantity,
    clearAll,
    calculateTotal,
    getItemCount,
  };
};