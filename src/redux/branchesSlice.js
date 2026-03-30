// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import { getBranches, addBranch, updateBranch, deleteBranch } from '../services/api';

// export const fetchBranches = createAsyncThunk('branches/fetch', async () => {
//   const response = await getBranches();
//   return response.data;
// });

// export const createBranch = createAsyncThunk('branches/create', async (branch) => {
//   const response = await addBranch(branch);
//   return response.data;
// });

// export const editBranch = createAsyncThunk('branches/edit', async ({ id, branch }) => {
//   const response = await updateBranch(id, branch);
//   return response.data;
// });

// export const removeBranch = createAsyncThunk('branches/remove', async (id) => {
//   await deleteBranch(id);
//   return id;
// });

// const branchesSlice = createSlice({
//   name: 'branches',
//   initialState: {
//     items: [],
//     loading: false,
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchBranches.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchBranches.fulfilled, (state, action) => {
//         state.loading = false;
//         state.items = action.payload;
//       })
//       .addCase(fetchBranches.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.error.message;
//       })
//       .addCase(createBranch.fulfilled, (state, action) => {
//         state.items.push(action.payload);
//       })
//       .addCase(editBranch.fulfilled, (state, action) => {
//         const index = state.items.findIndex((item) => item.id === action.payload.id);
//         if (index !== -1) {
//           state.items[index] = action.payload;
//         }
//       })
//       .addCase(removeBranch.fulfilled, (state, action) => {
//         state.items = state.items.filter((item) => item.id !== action.payload);
//       });
//   },
// });

// export default branchesSlice.reducer;
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getBranches, addBranch, updateBranch, deleteBranch } from '../services/api';

export const fetchBranches = createAsyncThunk('branches/fetch', async () => {
  const response = await getBranches();
  return response || [];  // ✅ Always return array
});

export const createBranch = createAsyncThunk('branches/create', async (branch) => {
  const response = await addBranch(branch);
  return response;
});

export const editBranch = createAsyncThunk('branches/edit', async ({ id, branch }) => {
  const response = await updateBranch(id, branch);
  return response;
});

export const removeBranch = createAsyncThunk('branches/remove', async (id) => {
  await deleteBranch(id);
  return id;
});

const branchesSlice = createSlice({
  name: 'branches',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBranches.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBranches.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload || [];
      })
      .addCase(fetchBranches.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.items = [];
      })
      .addCase(createBranch.fulfilled, (state, action) => {
        if (action.payload) {
          state.items.push(action.payload);
        }
      })
      .addCase(editBranch.fulfilled, (state, action) => {
        if (action.payload) {
          const index = state.items.findIndex((item) => item.id === action.payload.id);
          if (index !== -1) {
            state.items[index] = action.payload;
          }
        }
      })
      .addCase(removeBranch.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      });
  },
});

export default branchesSlice.reducer;