import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: {
    categories: [],
    loading: false,
    error: null,
  },
  reducers: {},
});

export const fetchCategories = () => ({ type: 'categories/fetch' });

export default categoriesSlice.reducer;