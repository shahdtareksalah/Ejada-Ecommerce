import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const actDeleteNewArrival = createAsyncThunk<number, number, { rejectValue: string }>(
  "newArrivals/actDeleteNewArrival",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`http://localhost:5005/newArrivals/${id}`);
      return id;
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.response?.data?.message || error.message);
      }
      return rejectWithValue("An unexpected error occurred");
    }
  }
);

export default actDeleteNewArrival;
