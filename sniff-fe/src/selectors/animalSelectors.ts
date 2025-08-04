import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';

export const selectAnimalsState = (state: RootState) => state.animal;

export const animalsSelector = createSelector(
  [selectAnimalsState],
  (animalState) => animalState.animals.animals,
);

export const animalsIdSelector = createSelector(
  [selectAnimalsState],
  (animalState) => animalState.animals.byId,
);

export const animalsLoadingSelector = createSelector(
  [selectAnimalsState],
  (animalState) => animalState.loading,
);
