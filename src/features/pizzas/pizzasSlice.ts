import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PizzaFilter } from '../../types';

interface PizzasState {
  activeFilter: PizzaFilter;
  selectedPizzaId: string | null;
}

const initialState: PizzasState = {
  activeFilter: 'all',
  selectedPizzaId: null,
};

const pizzasSlice = createSlice({
  name: 'pizzas',
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<PizzaFilter>) {
      state.activeFilter = action.payload;
    },
    selectPizza(state, action: PayloadAction<string | null>) {
      state.selectedPizzaId = action.payload;
    },
  },
});

export const { setFilter, selectPizza } = pizzasSlice.actions;
export default pizzasSlice.reducer;