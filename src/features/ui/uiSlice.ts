import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type FilterType = 'all' | 'crypto' | 'stock';
export type PageType = 'dashboard' | 'markets' | 'portfolio' | 'watchlist' | 'transactions' | 'settings';

interface UIState {
  activeFilter: FilterType;
  searchQuery: string;
  sidebarOpen: boolean;
  activeModal: string | null;
  activePage: PageType;       // Which sidebar page is currently shown
}

const initialState: UIState = {
  activeFilter: 'all',
  searchQuery: '',
  sidebarOpen: false,
  activeModal: null,
  activePage: 'dashboard',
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
    setActivePage(state, action: PayloadAction<PageType>) {
      state.activePage = action.payload;
    },
  },
});

export const { setFilter, setSearchQuery, toggleSidebar, openModal, closeModal, setActivePage } = uiSlice.actions;
export default uiSlice.reducer;
