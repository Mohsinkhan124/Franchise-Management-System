// import { configureStore } from '@reduxjs/toolkit';
// import productsReducer from './productsSlice';
// import branchesReducer from './branchesSlice';
// import offersReducer from './offersSlice';  // ✅ Add this

// export const store = configureStore({
//   reducer: {
//     products: productsReducer,
//     branches: branchesReducer,
//     offers: offersReducer,  // ✅ Add this
//   },
// });

import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productsSlice';
import branchesReducer from './branchesSlice';
import offersReducer from './offersSlice';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    branches: branchesReducer,
    offers: offersReducer,
  },
});