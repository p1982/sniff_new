import React from 'react';
import { Typography } from '@mui/material';
import { StyledBanner } from './styled';

const Banner = ({ title }: { title: string }) => {
  return (
    <StyledBanner>
      <Typography variant="h2">{title}</Typography>
    </StyledBanner>
  );
};

export default Banner;
