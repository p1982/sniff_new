import React from 'react';
import { render, screen } from '@testing-library/react';
import Banner from './Banner';
import '@testing-library/jest-dom';
import { ThemeProvider } from '@mui/material';
import StoreProvider from '../../store/StoreProvider';
import theme from '../../theme';

describe('Banner', () => {
  it('should render the banner with the provided title', () => {
    const title = 'Test Banner Title';

    render(
      <ThemeProvider theme={theme}>
        <StoreProvider>
          <Banner title={title} />
        </StoreProvider>
      </ThemeProvider>,
    );

    const bannerTitle = screen.getByText(title);
    expect(bannerTitle).toBeInTheDocument();
    expect(bannerTitle.tagName).toBe('H2');
  });
});
