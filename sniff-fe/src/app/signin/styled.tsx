'use client';
import { Box, Link, styled } from '@mui/material';

export const StyledBox = styled(Box)(() => ({
  display: 'flex',
  minHeight: '100vh',
  justifyContent: 'space-between',
  width: '100%',
  gap: '32px',
}));

export const StyledLinkSignin = styled(Link)(({ theme }) => ({
  color: theme.palette.custom.additional.blue,
  textDecoration: 'underline',
  textDecorationColor: theme.palette.custom.additional.blue,
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '1.5',
}));

export const StyledSection = styled(Box)(() => ({
  width: '51%',
  padding: '20px 0 20px 50px',
}));

export const StyledDiv = styled('div')(() => ({
  maxWidth: '450px',
  margin: '0 auto',
}));

export const StyledButtonWrapper = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  gap: '32px',
}));
