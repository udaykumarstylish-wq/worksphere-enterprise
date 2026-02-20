import { createSlice } from "@reduxjs/toolkit";

const storedToken = localStorage.getItem("token");

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: storedToken ? { email: "employee@worksphere.com" } : null,
    token: storedToken || null,
  },
  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.token = "fake-enterprise-jwt-token";

      localStorage.setItem("token", "fake-enterprise-jwt-token");
    },
    logout: (state) => {
      state.user = null;
      state.token = null;

      localStorage.removeItem("token");
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
