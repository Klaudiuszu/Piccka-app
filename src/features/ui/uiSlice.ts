import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  isNavOpen: boolean;
  activeSection: string;
}

const initialState: UiState = {
  isNavOpen: false,
  activeSection: 'home',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleNav(state) {
      state.isNavOpen = !state.isNavOpen;
    },
    closeNav(state) {
      state.isNavOpen = false;
    },
    setActiveSection(state, action: PayloadAction<string>) {
      state.activeSection = action.payload;
    },
  },
});

export const { toggleNav, closeNav, setActiveSection } = uiSlice.actions;
export default uiSlice.reducer;