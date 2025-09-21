import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { TProduct } from "@types";

const actGetNewArrivals = createAsyncThunk<TProduct[], void, { rejectValue: string }>(
  "newArrivals/actGetNewArrivals",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get<TProduct[]>("http://localhost:5005/newArrivals");
      return res.data;
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.response?.data?.message || error.message);
      }
      return rejectWithValue("An unexpected error occurred");
    }
  }
);

export default actGetNewArrivals;
