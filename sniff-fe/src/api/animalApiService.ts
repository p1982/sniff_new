import ApiService from './abstractApiService';
import sniffApiInstance from './interceptors';
import { ENDPOINT } from '../constants/constants';

class AnimalService extends ApiService {
  constructor() {
    super(sniffApiInstance);
  }

  async get<T = any>(
    endpoint: string = ENDPOINT.GetAnimal,
    options?: { params?: Record<string, any>; headers?: Record<string, any> },
  ): Promise<T> {
    try {
      const response = await super.get(endpoint, options);
      return response;
    } catch (error) {
      console.error('Error in AnimalService get:', error);
      throw error;
    }
  }
}

const animalServiceInstance = new AnimalService();

export default animalServiceInstance;
