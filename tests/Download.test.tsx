import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Dashboard from '../src/routes/Dashboard/Dashboard';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';

const renderDashboard = () => {
  const queryClient = new QueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    </QueryClientProvider>
  );
};

describe('Download', () => {
  it('shows toast after clicking download', async () => {
    renderDashboard();
    await waitFor(() => expect(screen.getByText('My Reports')).toBeInTheDocument());
    const downloadButtons = screen.getAllByText('Download');
    await userEvent.click(downloadButtons[0]);
    await waitFor(() => expect(screen.getByText('Download started')).toBeInTheDocument());
  });
});