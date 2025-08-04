import { Box, Button, styled, Typography } from '@mui/material';

export const StyledProfileContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4),
  minHeight: '100vh',
}));

export const StyledBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  maxWidth: '700px',
  gap: theme.spacing(6),
  marginBottom: '20px',
  width: '100%',
  '& > div': {
    flexBasis: '66.66%',
    '&:nth-of-type(2)': {
      flexBasis: '33.33%',
    },
  },
}));

export const StyledUserInfoCard = styled(Box)(() => ({}));

export const StyledButtonWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  gap: theme.spacing(4),
}));

export const StyledTypography = styled(Typography)(({ theme }) => ({
  borderBottom: `1px solid ${theme.palette.custom.black.highEmphasis}`,
}));

export const StyledFavoriteButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.shape.borderRadius,
  padding: theme.spacing(1, 4),
  textTransform: 'uppercase',
  fontWeight: 600,
  backgroundColor: theme.palette.secondary.main,
  color: theme.palette.custom.black.highEmphasis,
}));
