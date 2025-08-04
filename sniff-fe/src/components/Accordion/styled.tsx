import { Accordion, AccordionSummary, IconButton, styled } from '@mui/material';

export const StyledAccordion = styled(Accordion)(() => ({
  backgroundColor: '#f4f6f8',
  border: 'none',
  margin: '0 !important',
  boxShadow: 'none !important',
  '&::before': {
    border: 'none !important',
    boxShadow: 'none !important',
    backgroundColor: '#f4f6f8',
  },
}));

export const StyledIconButton = styled(IconButton)(() => ({
  display: 'flex',
  alignItems: 'center',
  gap: '20px',
  margin: '0 !important',
}));

export const StyledAccordionSummary = styled(AccordionSummary)(() => ({
  margin: '0 !important',
  height: 'auto',
  '&.Mui-expanded .MuiAccordionSummary-content': {
    margin: '0 !important',
  },
  '& .MuiAccordionSummary-content': {
    margin: 0,
  },
  '& .MuiAccordionSummary-contentGutters': {
    margin: 0,
  },
  '&.Mui-expanded': {
    margin: '0 !important',
    height: '40px',
  },
}));
