import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import ReportDetail from '../src/routes/ReportDetail/ReportDetail';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

const renderDetail = () => {
  const queryClient = new QueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={['/reports/r1']}>
        <Routes>
          <Route path="/reports/:id" element={<ReportDetail />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  );
};

describe('ReportDetail', () => {
  it('displays report history', async () => {
    renderDetail();
    await waitFor(() => expect(screen.getByText('History')).toBeInTheDocument());
    expect(await screen.findByText(/Created report/)).toBeInTheDocument();
  });
});