'use client';
import { AppBar, Link, Toolbar, styled } from '@mui/material';

interface StyledLinkProps {
  islast?: boolean;
}

interface StLinkProps {
  isprimary?: boolean;
}

export const StyledAppBar = styled(AppBar)(({ theme }) => ({
  paddingLeft: '50px',
  backgroundColor: theme.palette.custom.white.highEmphasis,
}));

export const StyledToolbar = styled(Toolbar)`
  display: flex;
  justify-content: space-between;
  padding: 0 !important;
  margin: 0;
`;

export const StyledBtnWrapper = styled('div')(() => ({
  display: 'flex',
  alignItems: 'center',
}));

export const StyledLink = styled(Link)<StyledLinkProps>(
  ({ theme, islast }) => ({
    width: '72px',
    height: '72px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: theme.palette.custom.black.highEmphasis,
    borderLeft: `2px solid ${theme.palette.custom.black.highEmphasis}`,
    borderRight: islast
      ? `2px solid ${theme.palette.custom.black.highEmphasis}`
      : 'none',
    '&:hover': {
      background: theme.palette.secondary.main,
    },
  }),
);

export const StLink = styled(Link)<StLinkProps>(({ theme, isprimary }) => ({
  height: '72px',
  width: '250px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  color: isprimary
    ? theme.palette.custom.black.highEmphasis
    : theme.palette.custom.white.highEmphasis,
  backgroundColor: isprimary
    ? theme.palette.custom.white.highEmphasis
    : theme.palette.custom.black.highEmphasis,
  fontSize: theme.typography.body2.fontSize,
  fontWeight: theme.typography.body2.fontWeight,
  lineHeight: theme.typography.body2.lineHeight,
  letterSpacing: theme.typography.body2.letterSpacing,
}));
