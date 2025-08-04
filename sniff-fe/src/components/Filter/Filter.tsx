'use client';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import React, { useEffect, useMemo } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import {
  StyledBox,
  StyledBoxContainer,
  StyledBoxWrapper,
  StyledButton,
  StyledForm,
} from './styled';
import { Typography } from '@mui/material';
import AccordionComponent from '../Accordion/Accordion';
import SelectInput from '../Select/SelectInput';
import DatePickerComponent from '../DatePickerComponent/DatePickerComponent';
import useCitiesOfUkraine from '@/hooks/useCityes';
import useBreeds from '@/hooks/useBreeds';
import { animalsIdSelector } from '@/selectors/animalSelectors';
import { getAnimals, GetAnimalsParams } from '@/store/slices/animalSlice';

export enum AnimalStatus {
  LOST = 'Загубили',
  LOOKING_FOR_OWNERS = 'Шукають власників',
  LOOKING_FOR_HOME = 'Шукає дім',
}
export enum AnimalSex {
  MALE = 'Хлопчик',
  FEMALE = 'Дівчинка',
  UNKNOWN = 'Невизначено',
}
export enum AnimalType {
  DOG = 'Собака',
  CAT = 'Котик',
  OTHER = 'Інше',
}
export enum AnimalDiseases {
  YES = 'Так',
  NO = 'Ні',
}
export enum AnimalVaccinated {
  YES = 'Так',
  NO = 'Ні',
}
export enum AnimalSterilized {
  YES = 'Так',
  NO = 'Ні',
}
const sortingOption = [
  { label: 'Спочатку нові', value: 'ASC' },
  { label: 'Спочатку старі', value: 'DESC' },
];

const typeOption = [
  {
    label: AnimalType.DOG,
    value: AnimalType.DOG,
  },
  {
    label: AnimalType.CAT,
    value: AnimalType.CAT,
  },
  {
    label: AnimalType.OTHER,
    value: AnimalType.OTHER,
  },
];
const statusOption = [
  {
    label: AnimalStatus.LOST,
    value: AnimalStatus.LOST,
  },
  {
    label: AnimalStatus.LOOKING_FOR_OWNERS,
    value: AnimalStatus.LOOKING_FOR_OWNERS,
  },
  {
    label: AnimalStatus.LOOKING_FOR_HOME,
    value: AnimalStatus.LOOKING_FOR_HOME,
  },
];
const sexOption = [
  {
    label: AnimalSex.MALE,
    value: AnimalSex.MALE,
  },
  {
    label: AnimalSex.FEMALE,
    value: AnimalSex.FEMALE,
  },
  {
    label: AnimalSex.UNKNOWN,
    value: AnimalSex.UNKNOWN,
  },
];
const diseasesOption = [
  {
    label: AnimalDiseases.YES,
    value: 'true',
  },
  {
    label: AnimalDiseases.NO,
    value: 'false',
  },
];
const vaccinatedOption = [
  {
    label: AnimalVaccinated.YES,
    value: 'true',
  },
  {
    label: AnimalVaccinated.NO,
    value: 'false',
  },
];
const sterilizedOption = [
  {
    label: AnimalSterilized.YES,
    value: 'true',
  },
  {
    label: AnimalSterilized.NO,
    value: 'false',
  },
];
const colorOption = [
  'Чорний',
  'Білий',
  'Сірий',
  'Бежевий',
  'Коричневий',
  'Рудий',
  'Різнокольоровий',
];
const sizeOption = [
  'Дуже велика',
  'Велика',
  'Середня',
  'Маленька',
  'Карликова',
];
const ageOption = ['0-1', '1-3', '4-6', '6-10', 'Більше 10 років'];
const Filter = () => {
  const dispatch = useAppDispatch();
  const animalsId = useAppSelector(animalsIdSelector);
  const citiesOfUkraine = useCitiesOfUkraine();
  const breedsOption = useBreeds();
  const formProps = useForm({
    defaultValues: {
      status: '',
      type: '',
      color: '',
      date: [null, null],
      sorting: '',
      location: '',
      sex: '',
      size: '',
      age: '',
      breed: '',
      sterilized: '',
      diseases: '',
      vaccination: '',
    },
    // resolver: yupResolver(schemaSignup),
  });

  const { reset, watch, formState } = formProps;
  const formValues = watch();
  const memoizedFormValues = useMemo(
    () => formValues,
    [JSON.stringify(formValues)],
  );

  useEffect(() => {
    const fetchFilteredData = async () => {
      try {
        const { sorting, vaccination, ...otherFilters } = memoizedFormValues;
        const requestData: GetAnimalsParams = {
          filters: { ...otherFilters },
        };

        if (requestData && requestData.filters && vaccination) {
          requestData.filters.attributes = vaccination;
        }

        if (sorting === 'ASC' || sorting === 'DESC') {
          requestData.sortOrder = sorting;
          requestData.sortField = 'name';
        }

        await dispatch(getAnimals(requestData));
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchFilteredData();
  }, [memoizedFormValues, dispatch]);

  return (
    <StyledBoxContainer>
      <StyledBox>
        <StyledBoxWrapper>
          <Typography variant="caption">
            Всього {animalsId.length} результатів
          </Typography>
          {formState.isDirty && (
            <StyledButton type="button" onClick={() => reset()}>
              Очистити все
            </StyledButton>
          )}
        </StyledBoxWrapper>

        <FormProvider {...formProps}>
          <StyledForm>
            <SelectInput
              name="sorting"
              label="Сортування"
              placeholder="Оберіть сортування"
              options={sortingOption}
            />
            <DatePickerComponent title="Дата" name="date" />
            <AccordionComponent
              title="Місцезнаходження"
              optionSelect={citiesOfUkraine}
              name="location"
              placeholder="Оберіть місто"
            />
            <AccordionComponent
              title="Тип тварини"
              name="type"
              optionsRadio={typeOption}
            />
            <AccordionComponent
              title="Статус"
              name="status"
              optionsRadio={statusOption}
            />
            <AccordionComponent
              title="Стать"
              name="sex"
              optionsRadio={sexOption}
            />
            <AccordionComponent
              title="Колір"
              name="color"
              optionCheckbox={colorOption}
            />
            <AccordionComponent
              title="Розмір"
              name="size"
              optionCheckbox={sizeOption}
            />
            <AccordionComponent
              title="Вік"
              name="age"
              optionCheckbox={ageOption}
            />
            <AccordionComponent
              title="Хвороби"
              name="diseases"
              optionsRadio={diseasesOption}
            />
            <AccordionComponent
              title="Щеплення"
              name="vaccination"
              optionsRadio={vaccinatedOption}
            />
            <AccordionComponent
              title="Стерілізація"
              name="sterilized"
              optionsRadio={sterilizedOption}
            />
            <AccordionComponent
              title="Порода"
              name="breed"
              optionSelect={breedsOption}
              placeholder="Оберіть породу"
            />
          </StyledForm>
        </FormProvider>
      </StyledBox>
    </StyledBoxContainer>
  );
};

export default Filter;
