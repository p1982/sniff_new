import { Box, styled } from '@mui/material';
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker';

export const StyledBox = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  maxWidth: '680px',
}));

export const StyledDatePicker = styled(DateRangePicker)(() => ({
  '& .MuiOutlinedInput-root': {
    height: '48px',
    fontSize: '12px',
    display: 'flex',
    alignItems: 'center',
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: '#000',
    },
  },
  '& .MuiInputLabel-root': {
    color: '#666',
    fontSize: '12px',
  },
  '& .MuiInputLabel-root.Mui-focused': {
    color: '#000',
    fontSize: '12px',
  },
}));
