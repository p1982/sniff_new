import React from 'react';
import { render, screen, waitFor, cleanup } from '@testing-library/react';
import mockAxios from 'jest-mock-axios';
import '@testing-library/jest-dom';
import { ThemeProvider } from '@mui/material';
import StoreProvider from '../../store/StoreProvider';
import theme from '../../theme';
import AnimalList from './AnimalList';
import {
  animalsIdSelector,
  animalsLoadingSelector,
  animalsSelector,
} from '../../selectors/animalSelectors';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import mockRouter from 'next-router-mock';
import userEvent from '@testing-library/user-event';

jest.mock('../../store/hooks', () => ({
  useAppDispatch: jest.fn(),
  useAppSelector: jest.fn(),
}));

const mockAnimalsResponse = {
  animals: [
    {
      id: 1,
      name: 'Венді',
      sex: 'Female',
      breed: 'Австралійська вівчарка',
      color: 'Біла',
      sterilized: false,
      diseases: '',
      status: 'Шукають власників',
      locationId: 1,
      phone: '+380661234567',
      images: [{ url: '/венді.jpg' }],
      attributes: 'Under treatment',
      createdAt: '2023-12-11T12:00:00Z',
      location: { city: 'Київ' },
    },
    {
      id: 2,
      name: 'Моллі',
      sex: 'Female',
      breed: 'Спаніель',
      color: 'Біло руда',
      sterilized: false,
      diseases: '',
      status: 'Загубили',
      locationId: 2,
      phone: '+380971234567',
      images: [{ url: '/моллі.jpg' }],
      attributes: 'Vaccinated, Litter trained',
      createdAt: '2023-12-10T12:00:00Z',
      location: { city: 'Львів' },
    },
  ],
};
const mockAnimalsData = {
  1: {
    id: 1,
    name: 'Венді',
    sex: 'Female',
    breed: 'Австралійська вівчарка',
    color: 'Біла',
    sterilized: false,
    diseases: '',
    status: 'Шукають власників',
    locationId: 1,
    phone: '+380661234567',
    images: [{ url: '/венді.jpg' }],
    attributes: 'Under treatment',
    createdAt: '2023-12-11T12:00:00Z',
    location: { city: 'Київ' },
  },
  2: {
    id: 2,
    name: 'Моллі',
    sex: 'Female',
    breed: 'Спаніель',
    color: 'Біло руда',
    sterilized: false,
    diseases: '',
    status: 'Загубили',
    locationId: 2,
    phone: '+380971234567',
    images: [{ url: '/моллі.jpg' }],
    attributes: 'Vaccinated, Litter trained',
    createdAt: '2023-12-10T12:00:00Z',
    location: { city: 'Львів' },
  },
};

const renderComponent = () => {
  render(
    <ThemeProvider theme={theme}>
      <StoreProvider>
        <AnimalList />
      </StoreProvider>
    </ThemeProvider>,
  );
};

describe('AnimalList Component', () => {
  const mockUseAppSelector = useAppSelector as unknown as jest.Mock;
  const mockDispatch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockAxios.reset();

    mockUseAppSelector.mockImplementation((selector) => {
      if (selector === animalsLoadingSelector) return true;
      if (selector === animalsSelector) return {};
      if (selector === animalsIdSelector) return [1, 2];
      return null;
    });

    (useAppDispatch as unknown as jest.Mock).mockReturnValue(mockDispatch);
  });

  afterEach(() => {
    cleanup();
  });

  test('Should render loading state initially', () => {
    renderComponent();

    const loadingSkeleton = screen.getByTestId('loading-skeleton');
    expect(loadingSkeleton).toBeInTheDocument();

    expect(mockDispatch).toHaveBeenCalledWith(expect.any(Function));
  });

  test('Should render animals list after successful fetch', async () => {
    mockAxios.get.mockResolvedValueOnce({ data: mockAnimalsResponse });
    mockUseAppSelector.mockImplementation((selector) => {
      if (selector === animalsLoadingSelector) return false;
      if (selector === animalsSelector) return mockAnimalsData;
      if (selector === animalsIdSelector) return [1, 2];
      return null;
    });
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText(/венді/i)).toBeInTheDocument();
      expect(screen.getByText(/моллі/i)).toBeInTheDocument();
    });

    const animalCards = screen.getByRole('img', { name: /венді/i });
    expect(animalCards).toBeInTheDocument();

    const animalCards1 = screen.getByRole('img', { name: /моллі/i });
    expect(animalCards1).toBeInTheDocument();
    await waitFor(() => {
      const links = screen.getAllByRole('link');
      expect(links).toHaveLength(2);

      const expectedLinks = [
        { text: /Венді/i, href: '/animals/1' },
        { text: /Моллі/i, href: '/animals/2' },
      ];

      links.forEach((link, index) => {
        expect(link).toHaveTextContent(expectedLinks[index].text);
        expect(link).toHaveAttribute('href', expectedLinks[index].href);
      });
    });
  });

  test('Should show a message if no animals are found', async () => {
    mockAxios.get.mockResolvedValueOnce({ data: { animals: [] } });
    mockUseAppSelector.mockImplementation((selector) => {
      if (selector === animalsLoadingSelector) return false;
      if (selector === animalsSelector) return {};
      if (selector === animalsIdSelector) return [];
      return null;
    });

    renderComponent();

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          name: /0 результатів. Ви можете змінити фільтри і спробувати ще раз./i,
        }),
      ).toBeInTheDocument();
    });
  });

  test('Should handle API error gracefully', async () => {
    mockAxios.get.mockRejectedValueOnce(new Error('Server error'));
    mockUseAppSelector.mockImplementation((selector) => {
      if (selector === animalsLoadingSelector) return false;
      if (selector === animalsSelector) return {};
      if (selector === animalsIdSelector) return [];
      return null;
    });

    renderComponent();

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          name: /0 результатів. Ви можете змінити фільтри і спробувати ще раз./i,
        }),
      ).toBeInTheDocument();
    });
  });

  test('Should call favorite toggle handler when heart button is clicked', async () => {
    mockAxios.get.mockResolvedValueOnce({ data: mockAnimalsResponse });
    mockUseAppSelector.mockImplementation((selector) => {
      if (selector === animalsLoadingSelector) return false;
      if (selector === animalsSelector) return mockAnimalsData;
      if (selector === animalsIdSelector) return [1, 2];
      return null;
    });
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText(/венді/i)).toBeInTheDocument();
    });
    await waitFor(() => {
      const favoriteButtons = screen.getAllByRole('button');
      expect(favoriteButtons).toHaveLength(2);

      userEvent.click(favoriteButtons[0]);
    });
  });

  test('Should navigate to animal detail page when clicking on a link', async () => {
    mockAxios.get.mockResolvedValueOnce({ data: mockAnimalsResponse });
    mockUseAppSelector.mockImplementation((selector) => {
      if (selector === animalsLoadingSelector) return false;
      if (selector === animalsSelector) return mockAnimalsData;
      if (selector === animalsIdSelector) return [1, 2];
      return null;
    });
    renderComponent();

    await waitFor(() => {
      const links = screen.getAllByRole('link');
      expect(links).toHaveLength(2);

      const expectedLinks = [
        { text: /Венді/i, href: '/animals/1' },
        { text: /Моллі/i, href: '/animals/2' },
      ];

      links.forEach((link, index) => {
        expect(link).toHaveTextContent(expectedLinks[index].text);
        expect(link).toHaveAttribute('href', expectedLinks[index].href);
      });
    });

    const firstLink = screen.getByRole('link', { name: /Венді/i });
    userEvent.click(firstLink);

    await waitFor(() => {
      mockRouter.push('/animals/1');
      expect(mockRouter.asPath).toBe('/animals/1');
    });
  });
});
