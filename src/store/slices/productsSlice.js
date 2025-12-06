
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:3333';

// Async thunks
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ limit = null } = {}) => {
    const response = await axios.get(`${API_BASE_URL}/products/all`);
    let products = response.data;
    
    if (limit) {
      products = products.slice(0, limit);
    }
    
    return products;
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id) => {
    const response = await axios.get(`${API_BASE_URL}/products/${id}`);
    return response.data[0]; // Бэкенд возвращает массив
  }
);

export const fetchProductsByCategory = createAsyncThunk(
  'products/fetchProductsByCategory',
  async ({ categoryId, limit = null }) => {
    const response = await axios.get(`${API_BASE_URL}/categories/${categoryId}`);
    let products = response.data.data || [];
    
    if (limit) {
      products = products.slice(0, limit);
    }
    
    return {
      category: response.data.category,
      products,
    };
  }
);

export const fetchDiscountedProducts = createAsyncThunk(
  'products/fetchDiscountedProducts',
  async () => {
    const response = await axios.get(`${API_BASE_URL}/products/all`);
    const products = response.data.filter(product => product.discont_price);
    return products;
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    products: [],
    currentProduct: null,
    categoryProducts: [],
    currentCategory: null,
    discountedProducts: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchProducts
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      
      // fetchProductById
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      
      // fetchProductsByCategory
      .addCase(fetchProductsByCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.categoryProducts = action.payload.products;
        state.currentCategory = action.payload.category;
      })
      .addCase(fetchProductsByCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      
      // fetchDiscountedProducts
      .addCase(fetchDiscountedProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDiscountedProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.discountedProducts = action.payload;
      })
      .addCase(fetchDiscountedProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearCurrentProduct } = productsSlice.actions;
export default productsSlice.reducer;
