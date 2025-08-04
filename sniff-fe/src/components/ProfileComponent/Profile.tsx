'use client';
import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchUserInfo } from '../../store/slices/sessionSlice';
import {
  StyledProfileContainer,
  StyledUserInfoCard,
  StyledFavoriteButton,
  StyledBox,
  StyledTypography,
  StyledButtonWrapper,
} from './styled';
import { Typography, Box, Button } from '@mui/material';

const Profile: React.FC = () => {
  const { user, loading } = useAppSelector((state) => state.session);

  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchUserInfo());
  }, [dispatch]);
  if (loading) {
    return <p>loading</p>;
  }

  return (
    <StyledProfileContainer>
      <StyledBox>
        <StyledUserInfoCard>
          <StyledTypography variant="h3" gutterBottom>
            Персональна інформація
          </StyledTypography>
          <StyledBox>
            <Typography variant="body2">Ім&apos;я:</Typography>
            <Typography variant="body2">{user?.firstName}</Typography>
          </StyledBox>
          <StyledBox>
            <Typography variant="body2">Прізвище:</Typography>
            <Typography variant="body2">{user?.lastName}</Typography>
          </StyledBox>
          <StyledBox>
            <Typography variant="body2">Email:</Typography>
            <Typography variant="body2">{user?.email}</Typography>
          </StyledBox>
          <StyledBox>
            <Typography variant="body2">Телефон:</Typography>
            <Typography variant="body2">
              {user?.phone || 'уточніть данні'}
            </Typography>
          </StyledBox>
          <StyledBox>
            <Typography variant="body2">Місто:</Typography>
            <Typography variant="body2">
              {user?.location || 'уточніть данні'}
            </Typography>
          </StyledBox>
        </StyledUserInfoCard>
        <Box>
          <StyledFavoriteButton href="/favorite">
            Мої улюбленці
          </StyledFavoriteButton>
        </Box>
      </StyledBox>

      <StyledButtonWrapper display="flex" justifyContent="space-between" mt={4}>
        <Button variant="contained">Редагувати</Button>
        <Button variant="outlined">Вийти</Button>
      </StyledButtonWrapper>
    </StyledProfileContainer>
  );
};

export default Profile;
