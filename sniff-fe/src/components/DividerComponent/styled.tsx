'use client';
import { Divider, Typography, styled } from '@mui/material';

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

export const StyledDivider = styled(Divider)(() => ({
  height: '1px',
  width: '126px',
  backgroundColor: 'black',
}));
