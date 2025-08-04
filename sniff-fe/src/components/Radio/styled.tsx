import { styled, FormControlLabel, RadioGroup } from '@mui/material';

export const StyledFormControlLabel = styled(FormControlLabel)<{
  'data-selected'?: boolean;
  isBorderShown?: boolean;
}>(({ theme, 'data-selected': isSelected, isBorderShown }) => ({
  '&.MuiFormControlLabel-root': {
    border: isBorderShown
      ? `1px solid ${theme.palette.custom.black.highEmphasis}`
      : 'none',
    borderRadius: '6px',
    display: 'flex',
    justifyContent: 'space-between',
    minWidth: { xs: '100%', sm: 'auto' },
    maxWidth: '330px',
    width: '100%',
    padding: '4px 8px',
    margin: '0',
    textAlign: 'center',
    color: theme.palette.custom.black.highEmphasis,
    backgroundColor: isSelected
      ? theme.palette.custom.additional.lightBlue
      : '',
    transition: 'background-color 0.3s ease, border-color 0.3s ease',

    '& .MuiRadio-root': {
      '&.Mui-checked': {
        color: theme.palette.custom.additional.lightBlue,
      },
    },
    '&.Mui-error': {
      borderColor: '#f44336 !important',
    },
    '& .MuiSvgIcon-root': {
      borderRadius: '50%',
      backgroundColor: theme.palette.custom.white.highEmphasis,
      border: isSelected
        ? `2px solid ${theme.palette.custom.black.highEmphasis}`
        : '',
      boxSizing: 'border-box',
    },
    '& .MuiTypography-root': {
      color: theme.palette.custom.black.highEmphasis,
      fontSize: theme.typography.body2.fontSize,
      fontWeight: theme.typography.body2.fontWeight,
      lineHeight: theme.typography.body2.lineHeight,
      margin: '0',
    },
  },
}));

export const StyledRadioGroup = styled(RadioGroup)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  '& .MuiRadio-root': {
    color: theme.palette.custom.black.highEmphasis,
  },
}));
