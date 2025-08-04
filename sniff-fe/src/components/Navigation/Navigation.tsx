import React from 'react';
import LogoIcon from '../../assets/Icons/LogoIcons';
import { StyledNav, StyledLink } from './styled';

const navItems = [
  { label: 'Головна', path: '/' },
  { label: 'Щасливі історії', path: '/happy-stories' },
  { label: 'Про нас', path: '/about' },
];

const Navigation = () => {
  return (
    <StyledNav>
      <LogoIcon />
      {navItems.map((item) => (
        <StyledLink
          key={item.label}
          href={item.path}
          style={{ textDecoration: 'none' }}
        >
          {item.label}
        </StyledLink>
      ))}
    </StyledNav>
  );
};

export default Navigation;
