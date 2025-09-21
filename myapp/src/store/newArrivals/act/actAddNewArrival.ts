import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { TProduct } from "@types";

type TNewArrival = Omit<TProduct, "id">;

const actAddNewArrival = createAsyncThunk<TProduct, TNewArrival, { rejectValue: string }>(
  "newArrivals/actAddNewArrival",
  async (newArrival, { rejectWithValue }) => {
    try {
      const res = await axios.post<TProduct>("http://localhost:5005/newArrivals", newArrival);
      return res.data;
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.response?.data?.message || error.message);
      }
      return rejectWithValue("An unexpected error occurred");
    }
  }
);

export default actAddNewArrival;
