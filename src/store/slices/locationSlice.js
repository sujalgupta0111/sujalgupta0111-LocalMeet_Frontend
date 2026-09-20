import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentLocation: "Chandausi",
  recentLocations: ["Chandausi", "Delhi", "Mumbai", "Bangalore"],
};

const locationSlice = createSlice({
  name: "location",
  initialState,
  reducers: {
    setCurrentLocation: (state, action) => {
      const location = action.payload;
      state.currentLocation = location;

      if (!state.recentLocations.includes(location)) {
        state.recentLocations.unshift(location);
        if (state.recentLocations.length > 5) {
          state.recentLocations.pop();
        }
      }
    },
  },
});

export const { setCurrentLocation } = locationSlice.actions;

export default locationSlice.reducer;
