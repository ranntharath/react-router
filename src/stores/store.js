import { configureStore } from '@reduxjs/toolkit'
import userSlice from './features/userSlice'
import { productAPi } from './api/productApi'
import { setupListeners } from '@reduxjs/toolkit/query'
export const store = configureStore({
  reducer: {
    user: userSlice,
    [productAPi.reducerPath]: productAPi.reducer

  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productAPi.middleware),
})
setupListeners(store.dispatch)

