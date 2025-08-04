import { FormControlLabel, styled } from '@mui/material';

export const StyledFormControlLabel = styled(FormControlLabel)(() => ({
  '& .MuiTypography-root': {
    fontSize: '16px',
    fontWeight: '500',
    transition: 'color 0.3s ease',
  },
}));
