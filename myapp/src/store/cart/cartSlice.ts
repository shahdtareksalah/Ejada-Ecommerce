import { createSlice } from "@reduxjs/toolkit";
import actGetProductsByItems from "./act/actGetProductsByItems";
import { getCartTotalQuantitySelector } from "./selectors";
import { isString } from "@types";
import type { TProduct, TLoading } from "@types";

interface ICartState {
  items: Record<number, number>;
  productsFullInfo: TProduct[];
  loading: TLoading;
  error: null | string;
}

const initialState: ICartState = {
  items: {},
  productsFullInfo: [],
  loading: "idle",
  error: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;

      // دعم الحالتين: لو جالك id بس أو كائن كامل
      const id = typeof product === "number" ? product : product.id;

      // زود الكمية
      state.items[id] = (state.items[id] || 0) + 1;

      // لو المنتج جالك ككائن كامل (new arrivals) ضيفه في productsFullInfo
      if (typeof product !== "number") {
        const exists = state.productsFullInfo.find((p) => p.id === product.id);
        if (!exists) {
          state.productsFullInfo.push(product);
        }
      }
    },
    cartItemChangeQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      state.items[id] = quantity;
    },
    cartItemRemove: (state, action) => {
      const id = action.payload;
      delete state.items[id];
      state.productsFullInfo = state.productsFullInfo.filter(
        (p) => p.id !== id
      );
    },
    clearCartAfterPlaceOrder: (state) => {
      state.items = {};
      state.productsFullInfo = [];
    },
    cleanCartProductsFullInfo: (state) => {
      state.productsFullInfo = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(actGetProductsByItems.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    builder.addCase(actGetProductsByItems.fulfilled, (state, action) => {
      state.loading = "succeeded";

      // دمج المنتجات الجديدة مع اللي موجود بالفعل
      const newProducts = action.payload.filter(
        (p: TProduct) => !state.productsFullInfo.find((el) => el.id === p.id)
      );
      state.productsFullInfo = [...state.productsFullInfo, ...newProducts];
    });
    builder.addCase(actGetProductsByItems.rejected, (state, action) => {
      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });
  },
});

export { getCartTotalQuantitySelector, actGetProductsByItems };

export const {
  addToCart,
  cartItemChangeQuantity,
  cartItemRemove,
  clearCartAfterPlaceOrder,
  cleanCartProductsFullInfo,
} = cartSlice.actions;

export default cartSlice.reducer;
