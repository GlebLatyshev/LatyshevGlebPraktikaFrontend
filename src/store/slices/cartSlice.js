import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    total: 0,
    count: 0,
  },
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity } = action.payload;
      const existingItem = state.items.find(item => item.id === product.id);
      
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({
          ...product,
          quantity,
        });
      }
      
      // Обновляем общую сумму и количество
      state.total = state.items.reduce((sum, item) => {
        const price = item.discont_price || item.price;
        return sum + (price * item.quantity);
      }, 0);
      
      state.count = state.items.reduce((sum, item) => sum + item.quantity, 0);
    },
    
    removeFromCart: (state, action) => {
      const productId = action.payload;
      state.items = state.items.filter(item => item.id !== productId);
      
      // Обновляем общую сумму и количество
      state.total = state.items.reduce((sum, item) => {
        const price = item.discont_price || item.price;
        return sum + (price * item.quantity);
      }, 0);
      
      state.count = state.items.reduce((sum, item) => sum + item.quantity, 0);
    },
    
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find(item => item.id === id);
      
      if (item) {
        item.quantity = Math.max(1, quantity);
      }
      
      // Обновляем общую сумму и количество
      state.total = state.items.reduce((sum, item) => {
        const price = item.discont_price || item.price;
        return sum + (price * item.quantity);
      }, 0);
      
      state.count = state.items.reduce((sum, item) => sum + item.quantity, 0);
    },
    
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      state.count = 0;
    },
    
    getCartTotal: (state) => {
      state.total = state.items.reduce((sum, item) => {
        const price = item.discont_price || item.price;
        return sum + (price * item.quantity);
      }, 0);
    },
    
    getCartItemsCount: (state) => {
      state.count = state.items.reduce((sum, item) => sum + item.quantity, 0);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  getCartTotal,
  getCartItemsCount,
} = cartSlice.actions;

export default cartSlice.reducer;