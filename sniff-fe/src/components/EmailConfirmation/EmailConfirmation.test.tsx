import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ThemeProvider } from '@mui/material';
import userEvent from '@testing-library/user-event';
import EmailConfirmation from './EmailConfirmation';
import theme from '../../theme';
import { confirmEmail } from '../../store/slices/sessionSlice';
import { decodeToken } from '@/utils/decodeToken';
import { useAppDispatch } from '../../store/hooks';
import { useRouter, useSearchParams } from 'next/navigation';
import mockRouter from 'next-router-mock';

jest.mock('../../store/hooks', () => ({
  useAppDispatch: jest.fn(),
}));

jest.mock('../../store/slices/sessionSlice', () => ({
  confirmEmail: jest.fn(),
}));

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(),
}));

jest.mock('../../utils/decodeToken', () => ({
  decodeToken: jest.fn(),
}));

describe('EmailConfirmation Component', () => {
  let mockPush: jest.Mock;
  let mockDispatch: jest.Mock;
  let mockSearchParams: { get: jest.Mock };

  beforeEach(() => {
    jest.clearAllMocks();

    // Mock useRouter
    mockPush = jest.fn();
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });

    // Mock useAppDispatch
    mockDispatch = jest.fn((action) => {
      if (typeof action === 'function') {
        return action();
      }
      return action;
    });
    (useAppDispatch as unknown as jest.Mock).mockReturnValue(mockDispatch);

    // Mock useSearchParams
    mockSearchParams = { get: jest.fn(() => 'test-token') };
    (useSearchParams as jest.Mock).mockReturnValue(mockSearchParams);
  });

  const renderComponent = () => {
    render(
      <ThemeProvider theme={theme}>
        <EmailConfirmation />
      </ThemeProvider>,
    );
  };

  it('renders user information and confirmation instructions', () => {
    (decodeToken as jest.Mock).mockReturnValueOnce({
      firstName: 'John',
      lastName: 'Doe',
    });

    renderComponent();

    expect(
      screen.getByRole('heading', { name: /Вітаємо, John Doe!/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Ми дуже раді, що ви долучилися до нас. Будь ласка, для завершення/i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Підтвердити пошту/i }),
    ).toBeInTheDocument();
  });

  it('calls confirmEmail and redirects on successful confirmation', async () => {
    (confirmEmail as unknown as jest.Mock).mockResolvedValueOnce({
      payload: { isEmailConfirmed: true },
    });

    renderComponent();

    const confirmButton = screen.getByRole('button', {
      name: /підтвердити пошту/i,
    });

    userEvent.click(confirmButton);

    await waitFor(() => {
      expect(confirmEmail).toHaveBeenCalledWith('test-token');
      expect(mockRouter).toMatchObject({
        asPath: '/',
      });
    });
  });

  it('handles invalid token gracefully', () => {
    (decodeToken as jest.Mock).mockReturnValueOnce(null);

    renderComponent();

    expect(
      screen.getByText(/Якщо кнопка “Підтвердити пошту” не працює/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /напишіть нам/i }),
    ).toBeInTheDocument();
  });
});
