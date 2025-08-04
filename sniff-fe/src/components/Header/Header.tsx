'use client';
import React from 'react';
import {
  StyledToolbar,
  StyledAppBar,
  StyledBtnWrapper,
  StyledLink,
  StLink,
} from './styled';
import Navigation from '../Navigation/Navigation';
import CommentIcon from '../../assets/Icons/CommentIcon';
import HeartIcon from '../../assets/Icons/HeartIcon';
import { useAppSelector } from '../../store/hooks';

const Header = () => {
  const user = useAppSelector((state) => state.session.user);
  return (
    <StyledAppBar position="static">
      <StyledToolbar>
        <Navigation />
        <StyledBtnWrapper>
          <StyledToolbar>
            <StyledLink islast={false} href="/chat">
              <CommentIcon />
            </StyledLink>
            <StyledLink islast={true} href="/favorites">
              <HeartIcon />
            </StyledLink>
          </StyledToolbar>
          <StLink
            isprimary={true}
            underline="none"
            href={`${user?.isEmailConfirmed ? '/profile' : '/signin'}`}
          >
            {user ? 'Твій профіль' : 'Авторизуватися'}
          </StLink>
          <StLink isprimary={false} underline="none" href="/create-animal">
            Додати тваринку
          </StLink>
        </StyledBtnWrapper>
      </StyledToolbar>
    </StyledAppBar>
  );
};

export default Header;
