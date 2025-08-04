import React from 'react';
import {
  fireEvent,
  render,
  screen,
  waitFor,
  cleanup,
} from '@testing-library/react';
import mockAxios from 'jest-mock-axios';
import mockRouter from 'next-router-mock';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { ThemeProvider } from '@mui/material';
import StoreProvider from '../../store/StoreProvider';
import theme from '../../theme';
import SignupPage from '../../app/signup/page';
import Signup from './Signup';

const renderComponentPage = () => {
  render(
    <ThemeProvider theme={theme}>
      <StoreProvider>
        <SignupPage />
      </StoreProvider>
    </ThemeProvider>,
  );
};

const renderComponent = () => {
  render(
    <ThemeProvider theme={theme}>
      <StoreProvider>
        <Signup />
      </StoreProvider>
    </ThemeProvider>,
  );
};

describe('Signup Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    mockAxios.reset();
    cleanup();
  });

  test('Should show error, if such email already exists', async () => {
    mockAxios.post.mockRejectedValueOnce({
      response: {
        data: { message: 'ця поштова адреса вже зайнята' },
      },
    });

    renderComponent();

    await userEvent.type(
      screen.getByRole('textbox', { name: 'Прізвище' }),
      'Іванов',
    );
    await userEvent.type(screen.getByRole('textbox', { name: 'І’мя' }), 'Іван');
    await userEvent.type(
      screen.getByRole('textbox', { name: 'Email-адреса' }),
      'existing@example.com',
    );
    await userEvent.type(
      screen.getByRole('textbox', { name: 'Номер телефону' }),
      '+380123456789',
    );

    await userEvent.click(screen.getByRole('combobox'));

    await userEvent.click(screen.getByText('Київ'));

    await userEvent.type(screen.getByLabelText('Пароль'), 'password123');
    await userEvent.type(
      screen.getByLabelText('Підтвердження паролю'),
      'password123',
    );
    const checkbox = screen.getByRole('checkbox', {
      name: /я погоджуюся з політикою приватності даного сайту/i,
    });
    expect(checkbox).not.toBeChecked();
    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    await userEvent.click(
      screen.getByRole('button', { name: /створити профіль/i }),
    );

    await waitFor(() => {
      expect(
        screen.getByText('ця поштова адреса вже зайнята', { exact: false }),
      ).toBeInTheDocument();
    });
  });

  test('Should successfully register if user entered valid input', async () => {
    renderComponent();
    await userEvent.type(
      screen.getByRole('textbox', { name: 'Прізвище' }),
      'Іванов',
    );
    await userEvent.type(screen.getByRole('textbox', { name: 'І’мя' }), 'Іван');
    await userEvent.type(
      screen.getByRole('textbox', { name: 'Email-адреса' }),
      'test@example.com',
    );
    await userEvent.type(
      screen.getByRole('textbox', { name: 'Номер телефону' }),
      '+380123456789',
    );
    await userEvent.click(screen.getByRole('combobox'));

    await userEvent.click(screen.getByText('Київ'));
    await userEvent.type(screen.getByLabelText('Пароль'), 'password123');
    await userEvent.type(
      screen.getByLabelText('Підтвердження паролю'),
      'password123',
    );
    const checkbox = screen.getByRole('checkbox', {
      name: /Я погоджуюся з політикою/i,
    });
    expect(checkbox).not.toBeChecked();
    fireEvent.change(checkbox, { target: { checked: true } });
    expect(checkbox).toBeChecked();
    userEvent.click(screen.getByRole('button', { name: /Створити профіль/i }));
    await waitFor(() => {
      expect(mockRouter).toMatchObject({
        asPath: '/',
      });
    });
  });

  test('Should render title', () => {
    renderComponent();
    const heading = screen.getByRole('heading', { name: /Вітаємо у SNIFF!/i });
    expect(heading).toBeInTheDocument();
  });

  test('Should successfully register if user entered valid input', async () => {
    renderComponent();
    userEvent.type(screen.getByRole('textbox', { name: 'Прізвище' }), 'Іванов');
    userEvent.type(screen.getByRole('textbox', { name: 'І’мя' }), 'Іван');
    userEvent.type(
      screen.getByRole('textbox', { name: 'Email-адреса' }),
      'test@example.com',
    );
    userEvent.type(
      screen.getByRole('textbox', { name: 'Номер телефону' }),
      '+380123456789',
    );
    userEvent.type(screen.getByRole('combobox'), 'Київ');
    userEvent.type(screen.getByLabelText('Пароль'), 'password123');
    userEvent.type(
      screen.getByLabelText('Підтвердження паролю'),
      'password123',
    );
    const checkbox = screen.getByRole('checkbox', {
      name: /Я погоджуюся з політикою/i,
    });
    expect(checkbox).not.toBeChecked();
    fireEvent.change(checkbox, { target: { checked: true } });
    expect(checkbox).toBeChecked();
    userEvent.click(screen.getByRole('button', { name: /Створити профіль/i }));
    await waitFor(() => {
      expect(mockRouter).toMatchObject({
        asPath: '/',
      });
    });
  });

  test('Should show validation error if fields are not filled', async () => {
    renderComponent();
    screen.getByRole('textbox', { name: 'Прізвище' });
    screen.getByRole('textbox', { name: 'І’мя' });
    screen.getByRole('textbox', { name: 'Email-адреса' });
    screen.getByRole('textbox', { name: 'Номер телефону' });
    screen.getByRole('combobox');
    screen.getByLabelText('Пароль');
    screen.getByLabelText('Підтвердження паролю');
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
    userEvent.click(screen.getByRole('button', { name: /Створити профіль/i }));

    await waitFor(() => {
      expect(screen.getByText(/прізвище обов'язкове/i)).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByText(/ім'я обов'язкове/i)).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByText(/email обов'язковий/i)).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByText(/телефон обов'язковий/i)).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByText(/місто обов'язкове/i)).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(
        screen.getByText(/пароль не повинен містити ваше ім'я чи прізвище/i),
      ).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(
        screen.getByText(/підтвердження паролю обов'язкове/i),
      ).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(
        screen.getByText(
          /погодження з політикою приватності данного сайту є обов’язковим\./i,
        ),
      ).toBeInTheDocument();
    });
  });

  test('Should show organization input if "organization" radio button is selected', async () => {
    renderComponent();
    const organizationRadio = screen.getByRole('radio', {
      name: /я представний організації/i,
    });
    expect(organizationRadio).toBeInTheDocument();

    userEvent.click(organizationRadio);
    await waitFor(() => {
      const organizationInput = screen.getByLabelText('Назва організації');
      expect(organizationInput).toBeInTheDocument();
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
