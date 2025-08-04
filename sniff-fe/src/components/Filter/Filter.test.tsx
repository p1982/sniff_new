import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import StoreProvider from '../../store/StoreProvider';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { ThemeProvider } from '@mui/material';
import { animalsIdSelector } from '@/selectors/animalSelectors';
import '@testing-library/jest-dom';
import HomeComponent from '../Home/Home';
import theme from '../../theme';
import userEvent from '@testing-library/user-event';

jest.mock('../../store/hooks', () => ({
  useAppDispatch: jest.fn(),
  useAppSelector: jest.fn(),
}));

jest.mock('../../hooks/useCityes', () =>
  jest.fn(() => [
    { label: 'Київ', value: 'Київ' },
    { label: 'Львів', value: 'Львів' },
  ]),
);

jest.mock('../../hooks/useBreeds', () =>
  jest.fn(() => [
    { label: 'Спаніель', value: 'Спаніель' },
    { label: 'Австралійська вівчарка', value: 'Австралійська вівчарка' },
  ]),
);

const renderComponent = () => {
  render(
    <ThemeProvider theme={theme}>
      <StoreProvider>
        <HomeComponent />
      </StoreProvider>
    </ThemeProvider>,
  );
};

describe('Filter Component', () => {
  const mockDispatch = jest.fn();
  const mockUseAppSelector = useAppSelector as unknown as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    (useAppDispatch as unknown as jest.Mock).mockReturnValue(mockDispatch);
    mockUseAppSelector.mockImplementation((selector) => {
      if (selector === animalsIdSelector) return [1, 2];
      return [];
    });
  });

  test('Should render all filter options', () => {
    renderComponent();

    // Verify that all filter options are rendered
    expect(screen.getByText(/Статус/i)).toBeInTheDocument();
    expect(screen.getByText(/Тип/i)).toBeInTheDocument();
    expect(screen.getByText(/Колір/i)).toBeInTheDocument();
    expect(screen.getByText(/Місто/i)).toBeInTheDocument();
    expect(screen.getByText(/Стать/i)).toBeInTheDocument();
    expect(screen.getByText(/Вік/i)).toBeInTheDocument();
    expect(screen.getByText(/Розмір/i)).toBeInTheDocument();
  });

  test('Should call dispatch when filters are applied', async () => {
    renderComponent();

    // Simulate user interaction with filters
    const statusSelect = screen.getByLabelText(/Статус/i);
    const citySelect = screen.getByLabelText(/Місто/i);

    userEvent.selectOptions(statusSelect, 'Загубили');
    userEvent.selectOptions(citySelect, 'Київ');

    // Simulate applying filters
    userEvent.click(screen.getByRole('button', { name: /Застосувати/i }));

    // Verify that the dispatch function is called
    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(expect.any(Function));
    });
  });

  test.only('Should reset filters when "Скинути" button is clicked', async () => {
    renderComponent();

    const statusSelect = screen.getByText(/статус/i);

    userEvent.click(statusSelect);
    const option = screen.getByText(/Загубили/i);
    userEvent.click(option);
    const btn = screen.getByRole('button', {
      name: /очистити все/i,
    });
    userEvent.click(btn);

    await waitFor(() => {
      expect((statusSelect as HTMLSelectElement).value).toBe('');
    });
  });
});
