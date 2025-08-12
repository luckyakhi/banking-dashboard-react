import { describe, it, expect } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import Reports from '../src/routes/Reports/Reports';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';

function renderWithProviders(ui: React.ReactElement) {
  const queryClient = new QueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>{ui}</BrowserRouter>
    </QueryClientProvider>
  );
}

describe('Reports', () => {
  it('renders reports table and filters by waitingOn', async () => {
    renderWithProviders(<Reports />);
    await waitFor(() => screen.getByText('Reports'));
    const select = screen.getByLabelText(/Filter by Waiting On/i);
    fireEvent.change(select, { target: { value: 'John Smith' } });
    await waitFor(() => {
      const rows = screen.getAllByRole('row');
      expect(rows.length).toBeGreaterThan(1);
    });
  });
});