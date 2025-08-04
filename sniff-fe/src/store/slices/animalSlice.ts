import animalServiceInstance from '@/api/animalApiService';
import { Animal } from '../../types';
import { RootState } from '../index';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ENDPOINT } from '@/constants/constants';
type AnimalMap = Record<number, Animal>;

export interface AnimalState {
  animals: {
    byId: number[];
    animals: AnimalMap;
  };
  loading: boolean;
  error: string | null;
}

export interface GetAnimalsParams {
  sortField?: string;
  sortOrder?: 'ASC' | 'DESC';
  page?: number;
  limit?: number;
  filters?: Record<string, any>;
}

const initialState: AnimalState = {
  animals: {
    byId: [],
    animals: {},
  },
  loading: false,
  error: null,
};

export const getAnimals = createAsyncThunk(
  'animal/animal',
  async (formData: GetAnimalsParams, { rejectWithValue }) => {
    try {
      const { filters, ...rest } = formData;
      const queryParams = {
        ...rest,
        ...filters,
      };

      const cleanedQueryParams = Object.fromEntries(
        Object.entries(queryParams).filter(
          ([_, value]) => value !== '' && value !== null && value !== undefined,
        ),
      );

      const response = await animalServiceInstance.get(ENDPOINT.GetAnimal, {
        params: cleanedQueryParams,
      });

      return response.animals;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch animals',
      );
    }
  },
);

const animalSlice = createSlice({
  name: 'animal',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAnimals.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        getAnimals.fulfilled,
        (state, action: PayloadAction<Animal[]>) => {
          state.loading = false;
          const animals = action.payload.reduce(
            (acc: AnimalMap, curr: Animal) => {
              acc[curr.id] = curr;
              return acc;
            },
            {},
          );
          const ids = action.payload.map(({ id }) => id);
          state.animals.animals = animals;
          state.animals.byId = ids;
        },
      )
      .addCase(getAnimals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default animalSlice.reducer;
export const selectAnimalsState = (state: RootState) => state.animal;
