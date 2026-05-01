import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type FilterType = 'all' | 'crypto' | 'stock';

interface UIState {
  activeFilter: FilterType;   // Market filter: all / crypto / stock
  searchQuery: string;        // Global search bar value
  sidebarOpen: boolean;       // Mobile sidebar toggle
  activeModal: string | null; // Which modal is currently open (e.g., 'trade')
}

const initialState: UIState = {
  activeFilter: 'all',
  searchQuery: '',
  sidebarOpen: false,
  activeModal: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<FilterType>) {
      state.activeFilter = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    openModal(state, action: PayloadAction<string>) {
      state.activeModal = action.payload;
    },
    closeModal(state) {
      state.activeModal = null;
    },
  },
});

export const { setFilter, setSearchQuery, toggleSidebar, openModal, closeModal } = uiSlice.actions;
export default uiSlice.reducer;
