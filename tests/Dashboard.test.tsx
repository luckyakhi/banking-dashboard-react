import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import Dashboard from '../src/routes/Dashboard/Dashboard';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
// @ts-ignore
import summaryData from '../src/mocks/data/summary.json';

function renderWithProviders(ui: React.ReactElement) {
  const queryClient = new QueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>{ui}</BrowserRouter>
    </QueryClientProvider>
  );
}

describe('Dashboard', () => {
  it('renders KPI counts and table rows', async () => {
    renderWithProviders(<Dashboard />);
    await waitFor(() => expect(screen.getByText('Reports Delayed')).toBeInTheDocument());
    expect(screen.getByText(String(summaryData.delayed))).toBeInTheDocument();
    // should render table rows
    summaryData.reports.forEach((report: any) => {
      expect(screen.getByText(report.name)).toBeInTheDocument();
    });
  });
});