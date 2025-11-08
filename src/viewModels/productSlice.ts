import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Product, fetchProducts } from '../models/Product';

export const getProducts = createAsyncThunk('product/getProducts', async () => {
  return await fetchProducts();
});

interface ProductState {
    products : Product[];
    loading:boolean;
    error:string | null;

}

const initialState: ProductState = {
    products : [],
    loading:false,
    error: null
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getProducts.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(getProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Error fetching products';
      });
  },
});

export default productSlice.reducer;
