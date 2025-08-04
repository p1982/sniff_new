import { Box, Button, styled } from '@mui/material';

export const StyledForm = styled('form')(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
}));

export const StyledBox = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
}));

export const StyledBoxWrapper = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '20px',
}));

export const StyledBoxContainer = styled(Box)(({ theme }) => ({
  maxWidth: '302px',
  border: `2px solid ${theme.palette.custom.black.highEmphasis}`,
  padding: '0 16px',
  borderRadius: '6px',
  height: '65%',
}));

export const StyledButton = styled(Button)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  color: `${theme.palette.custom.additional.red}`,
  textTransform: 'capitalize',
  fontSize: '12px',
}));
