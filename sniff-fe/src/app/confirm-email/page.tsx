import MainContent from '@/components/MainComponent/MainComponent';
import React from 'react';
import { StyledBox, StyledSection } from './styled';
import ReturnComponent from '../../components/ReturnComponent/ReturnComponent';
import BackGroundComponent from '../../components/BackGroundComponent/BackGroundComponent';
import EmailConfirmation from '@/components/EmailConfirmation/EmailConfirmation';

const EmailConfirmationPage = () => {
  return (
    <MainContent>
      <StyledBox>
        <StyledSection>
          <ReturnComponent />
          <EmailConfirmation />
        </StyledSection>
        <BackGroundComponent />
      </StyledBox>
    </MainContent>
  );
};

export default EmailConfirmationPage;
