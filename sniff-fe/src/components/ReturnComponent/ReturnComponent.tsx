import React from 'react';
import ArrowIcon from '../../assets/Icons/ArrowIcons';
import { StyledLink } from './styled';
import { StyledTypography } from '../common/styled';

const ReturnComponent = () => {
  return (
    <StyledTypography>
      <StyledLink href="/" underline="none" variant="caption">
        <ArrowIcon /> Повернутися на головну сторінку
      </StyledLink>
    </StyledTypography>
  );
};

export default ReturnComponent;
