import { configureStore } from '@reduxjs/toolkit';
import sessionSlice from './slices/sessionSlice';
import animalSlice from './slices/animalSlice';
import citySlice from './slices/citySlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      session: sessionSlice,
      animal: animalSlice,
      city: citySlice,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
