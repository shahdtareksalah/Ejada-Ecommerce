// @store/store.ts
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

// slices
import categories from "./categories/categoriesSlice";
import products from "./products/productsSlice";
import cart from "./cart/cartSlice";
import wishlist from "./wishlist/wishlistSlice";
import auth from "./auth/authSlice";
import orders from "./orders/ordersSlice";
import newArrivals from "./newArrivals/newArrivalsSlice";

// ✅ configs
const rootPersistConfig = {
  key: "root",
  storage,
  whitelist: ["cart", "auth"], // cart & auth بس بيتخزنوا
};

const authPersistConfig = {
  key: "auth",
  storage,
  whitelist: ["user", "accessToken"], // ✅ مش whiteList
};

const cartPersistConfig = {
  key: "cart",
  storage,
  whitelist: ["items"],
};

const newArrivalsPersistConfig = {
  key: "newArrivals",
  storage,
  whitelist: ["items"], // هتتخزن المنتجات الجديدة
};

// ✅ rootReducer
const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, auth),
  categories,
  products,
  newArrivals: persistReducer(newArrivalsPersistConfig, newArrivals),
  orders,
  cart: persistReducer(cartPersistConfig, cart),
  wishlist,
});

// ✅ persistedReducer
const persistedReducer = persistReducer(rootPersistConfig, rootReducer);

// ✅ store
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// ✅ types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// ✅ persistor
const persistor = persistStore(store);

export { store, persistor };
