import React, { ReactElement } from 'react';
import MainContent from '../../components/MainComponent/MainComponent';
import { Button } from '@mui/material';
import FacebookIcon from '../../assets/Icons/FacebookIcon';
import GoogleIcon from '../../assets/Icons/GoogleIcon';
import Signup from '../../components/Signup/Signup';
import BackGroundComponent from '../../components/BackGroundComponent/BackGroundComponent';
import {
  StyledBox,
  StyledBtnWrapper,
  StyledLinkSignin,
  StyledSection,
} from './styled';
import ReturnComponent from '../../components/ReturnComponent/ReturnComponent';
import { StyledTypography } from '../../components/common/styled';
import DividerComponent from '../../components/DividerComponent/DividerComponent';
import { ENDPOINT } from '../../constants/constants';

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
          <Signup />
          <DividerComponent />
          <StyledBtnWrapper>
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
          </StyledBtnWrapper>
          <StyledBtnWrapper>
            <StyledTypography>
              <StyledLinkSignin href="/signin" underline="none">
                Я вже маю профіль
              </StyledLinkSignin>
            </StyledTypography>
          </StyledBtnWrapper>
        </StyledSection>
        <BackGroundComponent />
      </StyledBox>
    </MainContent>
  );
};

export default SignupPage;
