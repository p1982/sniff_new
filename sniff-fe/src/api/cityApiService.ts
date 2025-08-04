import ApiService from './abstractApiService';
import sniffApiInstance from './interceptors';
import { ENDPOINT } from '../constants/constants';

class CityService extends ApiService {
  constructor() {
    super(sniffApiInstance);
  }

  async get(): Promise<any> {
    try {
      const response = await super.get(ENDPOINT.GetCity);
      return response;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
}

const cityServiceInstance = new CityService();

export default cityServiceInstance;
