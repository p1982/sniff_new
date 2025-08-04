import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import StoreProvider from '../../store/StoreProvider';
import { ThemeProvider } from '@mui/material';
import '@testing-library/jest-dom';
import Profile from './Profile';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import theme from '@/theme';
import mockAxios from 'jest-mock-axios';

jest.mock('../../store/hooks', () => ({
  useAppDispatch: jest.fn(),
  useAppSelector: jest.fn(),
}));

const renderComponent = () => {
  render(
    <ThemeProvider theme={theme}>
      <StoreProvider>
        <Profile />
      </StoreProvider>
    </ThemeProvider>,
  );
};

const mockUser = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'aaaa@example.com',
  phone: '123456789',
  location: 'Kyiv',
};

// const mockStore = configureStore([]);

describe('Profile Component', () => {
  const mockUseAppSelector = useAppSelector as unknown as jest.Mock;
  const mockDispatch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockAxios.reset();
    mockUseAppSelector.mockImplementation((selector) => {
      const mockState = {
        session: {
          loading: true,
          user: null,
        },
      };
      return selector(mockState);
    });
    (useAppDispatch as unknown as jest.Mock).mockReturnValue(mockDispatch);
  });

  afterEach(() => {
    cleanup();
  });

  test('Should render loading state when fetching user data', () => {
    mockAxios.get.mockResolvedValueOnce({ data: mockUser });

    mockUseAppSelector.mockImplementation((selector) => {
      const mockState = {
        session: {
          loading: true,
          user: null,
        },
      };
      return selector(mockState);
    });

    renderComponent();

    const loadingElement = screen.getByText(/loading/i);
    expect(loadingElement).toBeInTheDocument();
  });

  test('Should render user information after successful fetch', async () => {
    mockUseAppSelector.mockImplementation((selector) => {
      const mockState = {
        session: {
          loading: false,
          user: mockUser,
        },
      };
      return selector(mockState);
    });

    renderComponent();

    const headingElement = screen.getByRole('heading', {
      name: /персональна інформація/i,
    });
    expect(headingElement).toBeInTheDocument();

    const firstNameElement = screen.getByText(/John/i);
    expect(firstNameElement).toBeInTheDocument();

    const lastNameElement = screen.getByText(/Doe/i);
    expect(lastNameElement).toBeInTheDocument();

    const emailElement = screen.getByText(/aaaa@example.com/i);
    expect(emailElement).toBeInTheDocument();
  });
});
