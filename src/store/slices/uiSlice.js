import { createSlice } from "@reduxjs/toolkit";

const getInitialTheme = () => {
  if (typeof window === "undefined") return "system";
  const saved = localStorage.getItem("theme");
  return saved || "system";
};

const initialState = {
  theme: getInitialTheme(),
  sidebarOpen: true,
  showSignInDialog: false,
  showRegisterDialog: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload;
      localStorage.setItem("theme", action.payload);
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    openSignInDialog: (state) => {
      state.showSignInDialog = true;
      state.showRegisterDialog = false;
    },
    closeSignInDialog: (state) => {
      state.showSignInDialog = false;
    },
    openRegisterDialog: (state) => {
      state.showRegisterDialog = true;
      state.showSignInDialog = false;
    },
    closeRegisterDialog: (state) => {
      state.showRegisterDialog = false;
    },
  },
});

export const {
  setTheme,
  toggleSidebar,
  openSignInDialog,
  closeSignInDialog,
  openRegisterDialog,
  closeRegisterDialog,
} = uiSlice.actions;

export default uiSlice.reducer;
