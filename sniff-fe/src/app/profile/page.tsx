import React from 'react';
import MainContent from '../../components/MainComponent/MainComponent';
import ReturnComponent from '../../components/ReturnComponent/ReturnComponent';
import BackGroundComponent from '../../components/BackGroundComponent/BackGroundComponent';
import { StyledBox, StyledSection } from './styled';
import Banner from '../../components/banner/Banner';
import Profile from '@/components/ProfileComponent/Profile';

const ProfilePage: React.FC = () => {
  return (
    <MainContent>
      <Banner title="Профіль" />
      <StyledBox>
        <StyledSection>
          <ReturnComponent />
          <Profile />
        </StyledSection>
        <BackGroundComponent />
      </StyledBox>
    </MainContent>
  );
};

export default ProfilePage;
