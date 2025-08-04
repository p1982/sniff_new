export interface Location {
  city: string;
  id: number;
}

export interface User {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  isEmailConfirmed: boolean;
}

export interface SignupResponse {
  user: User;
  token: string;
}

export interface SignupPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  location?: string;
  organization?: string;
}

export enum OrganizationStatus {
  USER = 'user',
  ORGANIZATION = 'organization',
}

export interface SigninPayload {
  email: string;
  password: string;
}

export interface IAnimalImage {
  id?: number;
  url: string;
  animalId: number;
}

export enum AnimalSex {
  MALE = 'Хлопчик',
  FEMALE = 'Дівчинка',
}

export enum AnimalStatus {
  LOST = 'Загубили',
  LOOKING_FOR_OWNERS = 'Шукають власників',
  LOOKING_FOR_HOME = 'Шукає дім',
}

export interface Animal {
  id: number;
  name: string;
  sex: AnimalSex;
  breed: string;
  color: string;
  age?: number;
  sterilized: boolean;
  diseases: string;
  status: AnimalStatus;
  locationId: number;
  location: Location;
  userId?: number;
  attributes?: string;
  phone: string;
  images: IAnimalImage[];
  createdAt: string;
}

export interface AnimalResponse {
  animals: Animal[];
}

export interface AnimalState {
  animals: Animal[];
  loading: boolean;
  error: string | null;
}

export interface IRadioGroup {
  label: string;
  value: string;
}

export interface City {
  id: number;
  city: string;
}

export interface CityResponse {
  location: City[];
}

export interface Option {
  label: string;
  value: string;
}
