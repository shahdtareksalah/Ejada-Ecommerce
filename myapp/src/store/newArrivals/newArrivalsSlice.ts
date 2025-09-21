// src/store/newArrivals/newArrivalsSlice.ts
import { createSlice } from "@reduxjs/toolkit";
import actGetNewArrivals from "./act/actGetNewArrivals";
import actAddNewArrival from "./act/actAddNewArrival";
import actDeleteNewArrival from "./act/actDeleteNewArrival";
import type { TProduct } from "@types";

type TState = {
  items: TProduct[];
  loading: boolean;
  error: string | null;
};

const initialState: TState = {
  items: [],
  loading: false,
  error: null,
};

const newArrivalsSlice = createSlice({
  name: "newArrivals",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // GET
      .addCase(actGetNewArrivals.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(actGetNewArrivals.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(actGetNewArrivals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // ADD
      .addCase(actAddNewArrival.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })

      // DELETE
      .addCase(actDeleteNewArrival.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload);
      });
  },
});

export default newArrivalsSlice.reducer;
