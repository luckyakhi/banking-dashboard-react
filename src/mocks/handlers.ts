import { rest } from 'msw';
// @ts-ignore
import summaryData from './data/summary.json';
// @ts-ignore
import reportsData from './data/reports.json';

const simulateDelay = () => Math.floor(100 + Math.random() * 500);

export const handlers = [
  rest.get('/api/summary', async (req, res, ctx) => {
    return res(
      ctx.delay(simulateDelay()),
      ctx.status(200),
      ctx.json(summaryData)
    );
  }),
  rest.get('/api/reports', async (req, res, ctx) => {
    return res(
      ctx.delay(simulateDelay()),
      ctx.status(200),
      ctx.json(reportsData)
    );
  }),
  rest.get('/api/reports/:id', async (req, res, ctx) => {
    const { id } = req.params as { id: string };
    const report = (reportsData as any[]).find(r => r.id === id);
    if (!report) {
      return res(ctx.status(404));
    }
    const detail = {
      ...report,
      history: [
        { id: 'h1', action: 'Created report', date: 'Jan 1, 2021' },
        { id: 'h2', action: 'Edited report', date: 'Feb 15, 2021' },
        { id: 'h3', action: 'Submitted report', date: report.submissionDate }
      ]
    };
    return res(ctx.delay(simulateDelay()), ctx.json(detail));
  }),
  rest.get('/api/reports/:id/download', async (req, res, ctx) => {
    const { id } = req.params as { id: string };
    const report = (reportsData as any[]).find(r => r.id === id);
    if (!report) {
      return res(ctx.status(404));
    }
    const csv = `id,name,status,submissionDate,waitingOn\n${report.id},"${report.name}",${report.status},"${report.submissionDate}",${report.waitingOn}\n`;
    return res(
      ctx.delay(simulateDelay()),
      ctx.set('Content-Type', 'text/csv'),
      ctx.set('Content-Disposition', 'attachment; filename=report.csv'),
      ctx.body(csv)
    );
  })
];