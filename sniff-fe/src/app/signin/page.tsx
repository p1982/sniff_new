import React, { ReactElement } from 'react';
import MainContent from '../../components/MainComponent/MainComponent';
import { Button } from '@mui/material';
import FacebookIcon from '../../assets/Icons/FacebookIcon';
import GoogleIcon from '../../assets/Icons/GoogleIcon';
import {
  StyledBox,
  StyledDiv,
  StyledLinkSignin,
  StyledSection,
  StyledButtonWrapper,
} from './styled';
import Signin from '../../components/Signin/Signin';
import ReturnComponent from '../../components/ReturnComponent/ReturnComponent';
import DividerComponent from '../../components/DividerComponent/DividerComponent';
import BackGroundComponent from '../../components/BackGroundComponent/BackGroundComponent';
import {
  StyledTypography,
  StyledBtnWrapper,
} from '../../components/common/styled';
import { ENDPOINT } from '@/constants/constants';

const btns: IButtonConfig[] = [
  {
    text: 'Авторизуватися через Facebook',
    icon: <FacebookIcon />,
    style: 'outlined',
    href: `${process.env.NEXT_PUBLIC_BASE_URL}${ENDPOINT.AuthFacebook}`,
  },
  {
    text: 'Авторизуватися через Google',
    icon: <GoogleIcon />,
    style: 'outlined',
    href: `${process.env.NEXT_PUBLIC_BASE_URL}${ENDPOINT.AuthGmail}`,
  },
];

interface IButtonConfig {
  text: string;
  icon?: ReactElement;
  style: 'outlined' | 'contained';
  href: string;
}

const SignupPage: React.FC = () => {
  return (
    <MainContent>
      <StyledBox>
        <StyledSection>
          <ReturnComponent />
          <StyledDiv>
            <Signin />
            <DividerComponent />
            <StyledButtonWrapper>
              {btns.map((btn) => (
                <Button
                  variant={btn.style}
                  key={btn.text}
                  startIcon={btn.icon}
                  href={btn.href}
                >
                  {btn.text}
                </Button>
              ))}
            </StyledButtonWrapper>
            <StyledBtnWrapper>
              <StyledTypography>
                <StyledLinkSignin href="/signup" underline="none">
                  В мене немає профілю
                </StyledLinkSignin>
              </StyledTypography>
            </StyledBtnWrapper>
          </StyledDiv>
        </StyledSection>
        <BackGroundComponent />
      </StyledBox>
    </MainContent>
  );
};

export default SignupPage;
