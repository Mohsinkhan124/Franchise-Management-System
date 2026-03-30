// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import { getProducts, addProduct, updateProduct, deleteProduct } from '../services/api';

// export const fetchProducts = createAsyncThunk('products/fetch', async () => {
//   const response = await getProducts();
//   return response.data;
// });

// export const createProduct = createAsyncThunk('products/create', async (product) => {
//   const response = await addProduct(product);
//   return response.data;
// });

// export const editProduct = createAsyncThunk('products/edit', async ({ id, product }) => {
//   const response = await updateProduct(id, product);
//   return response.data;
// });

// export const removeProduct = createAsyncThunk('products/remove', async (id) => {
//   await deleteProduct(id);
//   return id;
// });

// const productsSlice = createSlice({
//   name: 'products',
//   initialState: {
//     items: [],
//     loading: false,
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchProducts.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchProducts.fulfilled, (state, action) => {
//         state.loading = false;
//         state.items = action.payload;
//       })
//       .addCase(fetchProducts.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.error.message;
//       })
//       .addCase(createProduct.fulfilled, (state, action) => {
//         state.items.push(action.payload);
//       })
//       .addCase(editProduct.fulfilled, (state, action) => {
//         const index = state.items.findIndex((item) => item.id === action.payload.id);
//         if (index !== -1) {
//           state.items[index] = action.payload;
//         }
//       })
//       .addCase(removeProduct.fulfilled, (state, action) => {
//         state.items = state.items.filter((item) => item.id !== action.payload);
//       });
//   },
// });

// export default productsSlice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getProducts, addProduct, updateProduct, deleteProduct } from '../services/api';

export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  const response = await getProducts();
  return response || [];
});

export const createProduct = createAsyncThunk('products/create', async (product) => {
  const response = await addProduct(product);
  return response;
});

export const editProduct = createAsyncThunk('products/edit', async ({ id, product }) => {
  const response = await updateProduct(id, product);
  return response;
});

export const removeProduct = createAsyncThunk('products/remove', async (id) => {
  await deleteProduct(id);
  return id;
});

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload || [];
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.items = [];
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        if (action.payload) state.items.push(action.payload);
      })
      .addCase(editProduct.fulfilled, (state, action) => {
        if (action.payload) {
          const index = state.items.findIndex((item) => item.id === action.payload.id);
          if (index !== -1) state.items[index] = action.payload;
        }
      })
      .addCase(removeProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      });
  },
});

export default productsSlice.reducer;