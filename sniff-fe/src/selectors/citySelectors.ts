import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';

export const selectUserState = (state: RootState) => state.city;

export const citiesSelector = createSelector(
  [selectUserState],
  (cityState) => cityState.city.cities,
);

export const citiesIdSelector = createSelector(
  [selectUserState],
  (cityState) => cityState.city.byId,
);

export const usersLoadingSelector = createSelector(
  [selectUserState],
  (cityState) => cityState.loading,
);
