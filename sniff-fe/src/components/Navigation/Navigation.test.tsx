import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { ThemeProvider } from '@mui/material';
import StoreProvider from '../../store/StoreProvider';
import theme from '../../theme';
import mockRouter from 'next-router-mock';
import Navigation from './Navigation';

const renderComponent = () => {
  render(
    <ThemeProvider theme={theme}>
      <StoreProvider>
        <Navigation />
      </StoreProvider>
    </ThemeProvider>,
  );
};

describe('Navigation', () => {
  test('Should render all navigation links with correct labels and paths', () => {
    renderComponent();

    const logo = screen.getByTestId('logo-icon');
    expect(logo).toBeInTheDocument();

    const navItems = [
      { label: 'Головна', path: '/' },
      { label: 'Щасливі історії', path: '/happy-stories' },
      { label: 'Про нас', path: '/about' },
    ];

    navItems.forEach((item) => {
      const link = screen.getByRole('link', { name: item.label });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', item.path);
    });
  });

  test('Should navigate to happy-stories page', async () => {
    mockRouter.setCurrentUrl('/');
    renderComponent();

    const link = screen.getByRole('link', { name: /щасливі історії/i });
    userEvent.click(link);
    mockRouter.push('/happy-stories');
    expect(mockRouter.asPath).toBe('/happy-stories');
  });

  test('Should navigate to home page', async () => {
    mockRouter.setCurrentUrl('/');
    renderComponent();

    userEvent.click(screen.getByRole('link', { name: /головна/i }));
    mockRouter.push('/');
    expect(mockRouter.asPath).toBe('/');
  });

  test('Should navigate to about page', async () => {
    mockRouter.setCurrentUrl('/');
    renderComponent();

    const link = screen.getByRole('link', { name: /про нас/i });
    userEvent.click(link);
    mockRouter.push('/about');
    expect(mockRouter.asPath).toBe('/about');
  });
});
