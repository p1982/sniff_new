import React from 'react';
import {
  StyledDivider,
  StyledDividerText,
  StyledDividerWrapper,
} from './styled';
import { StyledBtnWrapper } from '../common/styled';

const DividerComponent = () => {
  return (
    <StyledBtnWrapper>
      <StyledDividerWrapper>
        <StyledDivider />
        <StyledDividerText>або</StyledDividerText>
        <StyledDivider />
      </StyledDividerWrapper>
    </StyledBtnWrapper>
  );
};

export default DividerComponent;
