import React from 'react';
import { render, screen, waitFor, cleanup } from '@testing-library/react';
import mockAxios from 'jest-mock-axios';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { ThemeProvider } from '@mui/material';
import mockRouter from 'next-router-mock';
import StoreProvider from '../../store/StoreProvider';
import theme from '../../theme';
import SigninPage from '../../app/signup/page';
import Signin from './Signin';

const renderComponent = () => {
  render(
    <ThemeProvider theme={theme}>
      <StoreProvider>
        <Signin />
      </StoreProvider>
    </ThemeProvider>,
  );
};

const renderComponentPage = () => {
  render(
    <ThemeProvider theme={theme}>
      <StoreProvider>
        <SigninPage />
      </StoreProvider>
    </ThemeProvider>,
  );
};

describe('Signin Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    mockAxios.reset();
    cleanup();
  });

  test('Should render title', () => {
    renderComponent();
    const heading = screen.getByRole('heading', { name: /Вітаємо у SNIFF!/i });
    expect(heading).toBeInTheDocument();
  });

  test('Should render email and password fields and login button', () => {
    renderComponent();
    expect(
      screen.getByRole('textbox', { name: 'Email-адреса' }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Пароль')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Увійти/i })).toBeInTheDocument();
  });

  test('Should navigate to the home page if login is successful', async () => {
    renderComponent();

    await userEvent.type(
      screen.getByRole('textbox', { name: 'Email-адреса' }),
      'valid@example.com',
    );
    await userEvent.type(screen.getByLabelText('Пароль'), 'password123');
    await userEvent.click(screen.getByRole('button', { name: /Увійти/i }));

    await waitFor(() => {
      expect(mockRouter).toMatchObject({
        asPath: '/',
      });
    });
  });

  test('Should show error message if login fails', async () => {
    mockAxios.post.mockRejectedValueOnce({
      response: {
        data: { message: 'Невірний логін або пароль' },
      },
    });

    renderComponent();

    await userEvent.type(
      screen.getByRole('textbox', { name: 'Email-адреса' }),
      'invalid@example.com',
    );

    await userEvent.type(screen.getByLabelText('Пароль'), 'wrongpass123');

    await userEvent.click(screen.getByRole('button', { name: /Увійти/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/Невірний логін або пароль/i),
      ).toBeInTheDocument();
    });
  });

  test('Should show error message if email does not exist in database', async () => {
    mockAxios.post.mockRejectedValueOnce({
      response: {
        data: { message: 'Користувача з цією поштою не має в базі' },
      },
    });

    renderComponent();

    await userEvent.type(
      screen.getByRole('textbox', { name: 'Email-адреса' }),
      'invalid@example.com',
    );

    await userEvent.type(screen.getByLabelText('Пароль'), 'wrongpass123');

    await userEvent.click(screen.getByRole('button', { name: /Увійти/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/Користувача з цією поштою не має в базі/i),
      ).toBeInTheDocument();
    });
  });

  test('Should show validation errors if fields are empty', async () => {
    renderComponent();

    await userEvent.click(screen.getByRole('button', { name: /Увійти/i }));

    await waitFor(() => {
      expect(screen.getByText(/email обов'язковий/i)).toBeInTheDocument();
      expect(screen.getByText(/пароль обов'язковий/i)).toBeInTheDocument();
    });
  });

  test('Should authenticate user via Facebook', async () => {
    renderComponentPage();

    const facebookButton = screen.getByRole('link', {
      name: /авторизуватися через facebook/i,
    });

    expect(facebookButton).toBeInTheDocument();

    userEvent.click(facebookButton);

    mockAxios.post.mockResolvedValueOnce({
      data: {
        user: {
          id: 1,
          firstName: 'John',
          lastName: 'Doe',
          email: 'facebook@example.com',
        },
        token: 'mock-jwt-token',
      },
    });

    await waitFor(() => {
      expect(mockRouter).toMatchObject({
        asPath: '/',
      });
    });
  });

  test('Should authenticate user via Gmail', async () => {
    renderComponentPage();

    const gmailButton = screen.getByRole('link', {
      name: /авторизуватися через google/i,
    });

    expect(gmailButton).toBeInTheDocument();

    userEvent.click(gmailButton);

    mockAxios.post.mockResolvedValueOnce({
      data: {
        user: {
          id: 2,
          firstName: 'Jane',
          lastName: 'Smith',
          email: 'gmail@example.com',
        },
        token: 'mock-gmail-token',
      },
    });

    await waitFor(() => {
      expect(mockRouter).toMatchObject({
        asPath: '/',
      });
    });
  });
});
