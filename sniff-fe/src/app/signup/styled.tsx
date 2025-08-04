'use client';
import { Box, Divider, Link, Typography, styled } from '@mui/material';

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
  fontSize: theme.typography.body2.fontSize,
  fontWeight: theme.typography.body2.fontWeight,
  lineHeight: theme.typography.body2.lineHeight,
  marginBottom: theme.typography.body2.marginBottom,
  letterSpacing: theme.typography.body2.letterSpacing,
}));

export const StyledSection = styled(Box)(() => ({
  width: '51%',
  padding: '20px 0 20px 50px',
}));

export const StyledDividerWrapper = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '24px',
  width: '100%',
  maxWidth: '330px',
  textAlign: 'center',
  margin: '0',
  marginBottom: theme.spacing(2),
}));

export const StyledDividerText = styled(Typography)(() => ({
  marginTop: '10px',
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '1.5',
}));

export const StyledBtnWrapper = styled('div')(() => ({
  marginTop: '10px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '32px',
}));

export const StyledDivider = styled(Divider)(() => ({
  height: '1px',
  width: '126px',
  backgroundColor: 'black',
}));
