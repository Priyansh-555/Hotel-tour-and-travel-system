import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// ----- REGISTER -----
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (userData, { rejectWithValue }) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const data = await res.json();
      if (!res.ok) return rejectWithValue(data);

      return data;
    } catch (error) {
      return rejectWithValue({ error: "Server Error. Please try again later.", fields: {} });
    }
  }
);

// ----- VERIFY OTP -----
export const verifyOtp = createAsyncThunk(
  "auth/verifyOtp",
  async ({ userId, otp }, { rejectWithValue }) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, otp }),
      });

      const data = await res.json();
      if (!res.ok) return rejectWithValue(data.error || "OTP verification failed");

      return data;
    } catch (error) {
      return rejectWithValue("Server error. Please try again later.");
    }
  }
);

// ----- LOGIN -----
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      const data = await res.json();
      if (!res.ok) return rejectWithValue(data.error || "Login failed");

      return data;
    } catch (error) {
      return rejectWithValue("Server Error. Please try again later.");
    }
  }
);

// ----- FETCH HOTELS -----
export const fetchHotels = createAsyncThunk(
  "auth/fetchHotels",
  async (_, { rejectWithValue }) => {
    try {
      const url = `${import.meta.env.VITE_API_URL}/public/hotels`;
      const res = await fetch(url, {
        method: "GET",
        headers: { 
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
      });

      if (!res.ok) {
        const errorText = await res.text();
        return rejectWithValue(errorText || "Failed to fetch hotels");
      }

      const data = await res.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// ----- FETCH TREKS -----
export const fetchTreks = createAsyncThunk(
  "auth/fetchTreks",
  async (_, { rejectWithValue }) => {
    try {
      const url = `${import.meta.env.VITE_API_URL}/public/Treks`;
      const res = await fetch(url, {
        method: "GET",
        headers: { 
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
      });

      if (!res.ok) {
        const errorText = await res.text();
        return rejectWithValue(errorText || "Failed to fetch Treks");
      }

      const data = await res.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// ----- FETCH ROOMS -----
export const fetchRooms = createAsyncThunk(
  "auth/fetchRooms",
  async (hotelId, { rejectWithValue }) => {
    try {
      const url = `${import.meta.env.VITE_API_URL}/public/rooms/${hotelId}`;
      const res = await fetch(url, {
        method: "GET",
        headers: { 
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
      });

      if (!res.ok) {
        const errorText = await res.text();
        return rejectWithValue(errorText || "Failed to fetch rooms");
      }

      const data = await res.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// ----- SLICE -----
const authSlice = createSlice({
  name: "auth",
  initialState: {
    loading: false,
    user: JSON.parse(localStorage.getItem("user")) || null,
    error: null,
    fieldErrors: {},
    success: false,
    otpVerified: false,
    hotels: [],
    treks: [],
    rooms: [], // added rooms state
  },
  reducers: {
    resetAuth: (state) => {
      state.loading = false;
      state.error = null;
      state.fieldErrors = {};
      state.success = false;
      state.otpVerified = false;
    },
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    // ----- REGISTER -----
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.fieldErrors = {};
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.success = true;
        localStorage.setItem("user", JSON.stringify(action.payload));
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload?.error || "Registration failed";
        state.fieldErrors = action.payload?.fields || {};
      });

    // ----- LOGIN -----
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.success = true;
        localStorage.setItem("user", JSON.stringify(action.payload.user));
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload;
      });

    // ----- VERIFY OTP -----
    builder
      .addCase(verifyOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyOtp.fulfilled, (state) => {
        state.loading = false;
        state.otpVerified = true;
      })
      .addCase(verifyOtp.rejected, (state, action) => {
        state.loading = false;
        state.otpVerified = false;
        state.error = action.payload;
      });

    // ----- FETCH HOTELS -----
    builder
      .addCase(fetchHotels.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHotels.fulfilled, (state, action) => {
        state.loading = false;
        state.hotels = action.payload;
      })
      .addCase(fetchHotels.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // ----- FETCH TREKS -----
    builder
      .addCase(fetchTreks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTreks.fulfilled, (state, action) => {
        state.loading = false;
        state.treks = action.payload;
      })
      .addCase(fetchTreks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // ----- FETCH ROOMS -----
    builder
      .addCase(fetchRooms.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRooms.fulfilled, (state, action) => {
        state.loading = false;
        state.rooms = action.payload;
      })
      .addCase(fetchRooms.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetAuth, logout } = authSlice.actions;
export default authSlice.reducer;
