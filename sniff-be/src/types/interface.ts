export enum AnimalSex {
  MALE = 'Хлопчик',
  FEMALE = 'Дівчинка',
  OTHER = 'Невизначено',
}

export const sizeOption = [
  'Дуже велика',
  'Велика',
  'Середня',
  'Маленька',
  'Карликова',
];

export enum AnimalType {
  DOG = 'Собака',
  CAT = 'Котик',
  OTHER = 'Інше',
}

export enum SizeOption {
  VERY_LARGE = 'Дуже велика',
  LARGE = 'Велика',
  MEDIUM = 'Середня',
  SMALL = 'Маленька',
  DWARF = 'Карликова',
}

export enum AnimalStatus {
  LOST = 'Загубили',
  LOOKING_FOR_OWNERS = 'Шукають власників',
  LOOKING_FOR_HOME = 'Шукає дім',
}

export interface IOrganizationResponse {
  id: number;
  name: string;
  userId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IOrganizationRequest {
  name: string;
  userId: number;
}

export interface ILocationRequest {
  city: string;
}

export interface ILocationResponse {
  id: number;
  city: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserRequest {
  firstName?: string;
  lastName?: string;
  password?: string;
  email?: string;
  locationId?: number;
  phone?: string;
  organization?: string;
  location?: string;
}

export interface IProviderRequest {
  name: string;
  externalProviderId: string;
}

export interface IProviderResponse {
  id: number;
  name: string;
  externalProviderId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserResponse {
  id: number;
  firstName: string;
  lastName: string;
  isEmailConfirmed?: boolean;
  email?: string;
  locationId?: number;
  phone?: string;
  organizations?: IOrganizationResponse[];
  location?: ILocationResponse;
  provider?: IProviderResponse;
  createdAt: Date;
  updatedAt: Date;
}

export interface CredentialResponse {
  user: IUserResponse;
  token: string;
}

export interface IAnimalImage {
  id: number;
  url: string;
  animalId: number;
}

export interface IAnimalImageRequest {
  url: string;
  animalId: number;
}

export interface IAnimalImageResponse {
  url: string;
  animalId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IAnimal {
  id?: number;
  name: string;
  sex: AnimalSex;
  breed: string;
  color: string;
  age?: number;
  sterilized: boolean;
  diseases: string;
  status: AnimalStatus;
  locationId: number;
  location?: Location;
  userId?: number;
  phone: string;
  images?: IAnimalImage[];
}

export interface IAnimalRequest {
  name: string;
  sex: AnimalSex;
  breed: string;
  color: string;
  age?: number;
  sterilized: boolean;
  diseases: string;
  status: AnimalStatus;
  locationId: number;
  location?: Location;
  userId?: number;
  phone: string;
}
