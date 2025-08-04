import { City, CityResponse } from '../../types';
import { RootState } from '../index';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import cityServiceInstance from '@/api/cityApiService';
type CityMap = Record<number, City>;

export interface CityState {
  city: {
    byId: number[];
    cities: CityMap;
  };
  loading: boolean;
  error: string | null;
}

const initialState: CityState = {
  city: {
    byId: [],
    cities: {},
  },
  loading: false,
  error: null,
};

export const getCities = createAsyncThunk(
  'city/city',
  async (_, { rejectWithValue }) => {
    try {
      const response: CityResponse = await cityServiceInstance.get();
      return response.location;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message || 'City get error');
    }
  },
);

const citySlice = createSlice({
  name: 'city',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getCities.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCities.fulfilled, (state, action: PayloadAction<City[]>) => {
        state.loading = false;
        const city = action.payload.reduce((acc: CityMap, curr: City) => {
          acc[curr.id] = curr;
          return acc;
        }, {});
        const ids = action.payload.map(({ id }) => id);
        state.city.cities = city;
        state.city.byId = ids;
      })
      .addCase(getCities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default citySlice.reducer;
export const selectCitiesState = (state: RootState) => state.city;
