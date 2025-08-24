import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import api from "../../axiosInstances";
const API_URL = import.meta.env.VITE_API_URL;
// SIGNUP
export const signUpUser = createAsyncThunk(
  "/auth/signUpUser",
  async (formData, { rejectWithValue }) => {
    try {
      await axios.post(`${API_URL}/users/register`, formData);
      return true;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.response?.data ||
          error.message ||
          "Registration failed"
      );
    }
  }
);

// LOGIN

// export const login = createAsyncThunk(
//   "auth/login",
//   async (formData, { rejectWithValue }) => {
//     try {
//       await axios.post(`${API_URL}/users/login`, formData, {
//         withCredentials: true,
//       });
//       const res = await axios.get(`${API_URL}/users/profile`, {
//         withCredentials: true,
//       });
//       return res.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data?.message ||
//           error.response?.data ||
//           error.message ||
//           "Login failed"
//       );
//     }
//   }
// );
export const login = createAsyncThunk(
  "auth/login",
  async (formData, { rejectWithValue }) => {
    try {
      const loginRes = await axios.post(`${API_URL}/users/login`, formData, {
        withCredentials: true,
      });
      if (loginRes.data?.status === "MFA_REQUIRED") {
        return {
          mfaRequired: true,
          message: loginRes.data.message,
        };
      }
      const res = await axios.get(`${API_URL}/users/profile`, {
        withCredentials: true,
      });
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.response?.data ||
          error.message ||
          "Login failed"
      );
    }
  }
);
//PROFILE
export const userProfile = createAsyncThunk(
  "auth/userprofile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(`${API_URL}/users/profile`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      if (error.response?.status === 401) {
        return rejectWithValue(null); // not an error, just not logged in
      }
      return rejectWithValue(
        error.response?.data?.message ||
          error.response?.data ||
          error.message ||
          "get user data failed"
      );
    }
  }
);

// LOGOUT
export const logOut = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.post(
        `${API_URL}/users/logout`,
        {},
        {
          withCredentials: true,
        }
      );
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.response?.data ||
          error.message ||
          "logout failed"
      );
    }
  }
);
export const reqResetPassword = createAsyncThunk(
  "auth/req-reset-password",
  async (email, { rejectWithValue }) => {
    try {
      const res = await axios.post(`${API_URL}/users/req-reset-password`, {
        email,
      });
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.response?.data ||
          error.message ||
          "req-reset-password failed"
      );
    }
  }
);
export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async ({ formData, token }, { rejectWithValue }) => {
    try {
      // Spread formData to avoid nested 'formData' on the backend
      const res = await axios.post(`${API_URL}/users/reset-password/${token}`, {
        ...formData,
      });
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.response?.data ||
          error.message ||
          "reset-password failed"
      );
    }
  }
);
export const deleteAccount = createAsyncThunk(
  "auth/deleteAccount",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axios.delete(`${API_URL}/users/delete-user/${id}`,{withCredentials:true});
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.response?.data ||
          error.message ||
          "Delete Account failed"
      );
    }
  }
);
