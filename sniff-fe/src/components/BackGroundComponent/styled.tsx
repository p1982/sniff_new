'use client';
import { Box, styled } from '@mui/material';

export const StyledBox = styled(Box)(() => ({
  minHeight: '100vh',
  width: '41%',
  aspectRatio: '4 / 4',
  position: 'relative',
  backgroundRepeat: 'repeat-y',
  backgroundSize: '100%',
}));
