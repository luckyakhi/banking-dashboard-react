import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../src/App';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';

const renderApp = () => {
  const queryClient = new QueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={['/dashboard']}>
        <App />
      </MemoryRouter>
    </QueryClientProvider>
  );
};

describe('Navigation', () => {
  it('navigates to report detail when clicking History', async () => {
    renderApp();
    await waitFor(() => expect(screen.getByText('My Reports')).toBeInTheDocument());
    const historyLinks = await screen.findAllByText('History');
    fireEvent.click(historyLinks[0]);
    await waitFor(() => expect(screen.getByText('History')).toBeInTheDocument());
  });
});