import { configureStore } from '@reduxjs/toolkit';
import uiReducer from '../features/ui/uiSlice';
import pizzasReducer from '../features/pizzas/pizzasSlice';
import contactReducer from '../features/contact/contactSlice';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    pizzas: pizzasReducer,
    contact: contactReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;