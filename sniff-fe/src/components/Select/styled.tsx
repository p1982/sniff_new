import { styled, TextField } from '@mui/material';

export const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '6px',
    boxSizing: 'border-box !important',
    padding: '9px 4px',
    color: theme.palette.custom.black.highEmphasis,
    fontSize: theme.typography.body2.fontSize,
    fontWeight: theme.typography.body2.fontWeight,
    lineHeight: theme.typography.body2.lineHeight,
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.custom.black.highEmphasis,
    },
    '& .MuiInputAdornment-root': {
      paddingRight: '16px',
    },
    '&.Mui-error fieldset': {
      borderColor: '#f44336',
    },
  },
}));
