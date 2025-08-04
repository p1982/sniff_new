'use client';
import { styled, Link } from '@mui/material';

export const StyledNav = styled('nav')(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  gap: '40px',
  alignItems: 'center',
}));

export const StyledLink = styled(Link)(({ theme }) => ({
  color: theme.palette.custom.black.mediumEmphasis,
  fontSize: theme.typography.body2.fontSize,
  fontWeight: theme.typography.body2.fontWeight,
  lineHeight: theme.typography.body2.lineHeight,
  marginBottom: theme.typography.body2.marginBottom,
  letterSpacing: theme.typography.body2.letterSpacing,
}));
