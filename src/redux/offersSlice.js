// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import { getOffers, addOffer, updateOffer, deleteOffer } from '../services/api';

// export const fetchOffers = createAsyncThunk('offers/fetch', async () => {
//   const response = await getOffers();
//   return response.data;
// });

// export const createOffer = createAsyncThunk('offers/create', async (offer) => {
//   const response = await addOffer(offer);
//   return response.data;
// });

// export const editOffer = createAsyncThunk('offers/edit', async ({ id, offer }) => {
//   const response = await updateOffer(id, offer);
//   return response.data;
// });

// export const removeOffer = createAsyncThunk('offers/remove', async (id) => {
//   await deleteOffer(id);
//   return id;
// });

// const offersSlice = createSlice({
//   name: 'offers',
//   initialState: {
//     items: [],
//     loading: false,
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchOffers.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchOffers.fulfilled, (state, action) => {
//         state.loading = false;
//         state.items = action.payload;
//       })
//       .addCase(fetchOffers.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.error.message;
//       })
//       .addCase(createOffer.fulfilled, (state, action) => {
//         state.items.push(action.payload);
//       })
//       .addCase(editOffer.fulfilled, (state, action) => {
//         const index = state.items.findIndex((item) => item.id === action.payload.id);
//         if (index !== -1) {
//           state.items[index] = action.payload;
//         }
//       })
//       .addCase(removeOffer.fulfilled, (state, action) => {
//         state.items = state.items.filter((item) => item.id !== action.payload);
//       });
//   },
// });

// export default offersSlice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getOffers, addOffer, updateOffer, deleteOffer } from '../services/api';

export const fetchOffers = createAsyncThunk('offers/fetch', async () => {
  const response = await getOffers();
  return response || [];
});

export const createOffer = createAsyncThunk('offers/create', async (offer) => {
  const response = await addOffer(offer);
  return response;
});

export const editOffer = createAsyncThunk('offers/edit', async ({ id, offer }) => {
  const response = await updateOffer(id, offer);
  return response;
});

export const removeOffer = createAsyncThunk('offers/remove', async (id) => {
  await deleteOffer(id);
  return id;
});

const offersSlice = createSlice({
  name: 'offers',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOffers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchOffers.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload || [];
      })
      .addCase(fetchOffers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.items = [];
      })
      .addCase(createOffer.fulfilled, (state, action) => {
        if (action.payload) state.items.push(action.payload);
      })
      .addCase(editOffer.fulfilled, (state, action) => {
        if (action.payload) {
          const index = state.items.findIndex((item) => item.id === action.payload.id);
          if (index !== -1) state.items[index] = action.payload;
        }
      })
      .addCase(removeOffer.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      });
  },
});

export default offersSlice.reducer;