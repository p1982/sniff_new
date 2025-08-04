'use client';
import { Box, styled } from '@mui/material';

export const StyledBanner = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.custom.additional.lightBlue,
  height: '108px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  paddingTop: '18px',
  paddingBottom: '18px',
  borderTop: `2px solid ${theme.palette.custom.black.highEmphasis}`,
  borderBottom: `2px solid ${theme.palette.custom.black.highEmphasis}`,
}));
