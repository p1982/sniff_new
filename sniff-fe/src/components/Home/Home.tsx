'use client';
import React, { useEffect } from 'react';
import { StyledBox, StyledTypography } from './styled';
import AnimalList from '../AnimalList/AnimalList';
import useToken from '@/hooks/useToken';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchUserInfo } from '@/store/slices/sessionSlice';
import { animalsIdSelector } from '@/selectors/animalSelectors';
import ContainerComponent from '../Container/Container';
import {
  checkAndRemoveTokenFromCookies,
  checkAndRemoveTokenFromLocalStorage,
} from '../../utils/checkTokenExpire';
import { getCities } from '../../store/slices/citySlice';
import Filter from '../Filter/Filter';
const HomeComponent = () => {
  const animalsId = useAppSelector(animalsIdSelector);
  const dispatch = useAppDispatch();
  useToken();
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      dispatch(fetchUserInfo());
    }
  }, [dispatch]);

  useEffect(() => {
    checkAndRemoveTokenFromLocalStorage();
    checkAndRemoveTokenFromCookies();
  }, []);

  useEffect(() => {
    dispatch(getCities());
  }, [dispatch]);
  return (
    <>
      <ContainerComponent>
        {!!animalsId.length && (
          <StyledTypography variant="h2">
            Скроль вниз, аби побачити більше хвостатих
          </StyledTypography>
        )}
        {!animalsId.length && (
          <StyledTypography variant="h2">
            Не знайдено жодної тваринки
          </StyledTypography>
        )}
        <StyledBox>
          <Filter />
          <AnimalList />
        </StyledBox>
      </ContainerComponent>
    </>
  );
};

export default HomeComponent;
