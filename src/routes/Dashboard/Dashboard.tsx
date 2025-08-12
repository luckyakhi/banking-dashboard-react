import React from 'react';
import { useQuery } from '@tanstack/react-query';
import KPICard from '../../components/KPICard/KPICard';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import styles from './Dashboard.module.css';
import { Link } from 'react-router-dom';
import { useToastStore } from '../../components/Toast/ToastStore';

interface Report {
  id: string;
  name: string;
  status: string;
  submissionDate: string;
  waitingOn: string;
}

interface DonutSegment {
  status: string;
  count: number;
}

interface EventItem {
  id: string;
  user: string;
  action: string;
  time: string;
  avatar: string;
}

interface SummaryResponse {
  delayed: number;
  issues: number;
  pendingReview: number;
  donut: DonutSegment[];
  events: EventItem[];
  milestones: { date: string; today?: boolean }[];
  reports: Report[];
}

const Dashboard: React.FC = () => {
  const { data } = useQuery<SummaryResponse>(['summary'], async () => {
    const res = await fetch('/api/summary');
    if (!res.ok) throw new Error('Failed to load summary');
    return res.json();
  });
  const { addToast } = useToastStore();

  if (!data) {
    return <div className={styles.loading}>Loading...</div>;
  }

  const total = data.donut.reduce((sum, seg) => sum + seg.count, 0);
  const submitted = data.donut.find(
    seg => seg.status.toLowerCase() === 'submitted'
  )?.count ?? 0;
  const percent = total ? Math.round((submitted / total) * 100) : 0;

  const handleDownload = async (id: string, name: string) => {
    try {
      const res = await fetch(`/api/reports/${id}/download`);
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `${name.replace(/\s+/g, '_')}.csv`;
      anchor.click();
      window.URL.revokeObjectURL(url);
      addToast('Download started');
    } catch (error) {
      addToast('Download failed');
    }
  };

  return (
    <main className={styles.container}>
      <div className={styles.kpiRow}>
        <KPICard count={data.delayed} label="Reports Delayed" color="danger" />
        <KPICard count={data.issues} label="Reports with Data Issues" color="warning" />
        <KPICard count={data.pendingReview} label="Reports Pending Review" color="primary" />
      </div>
      <div className={styles.grid}>
        <section className={styles.tableCard} aria-label="Reports">
          <div className={styles.tableHeader}>
            <h2>My Reports</h2>
          </div>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Submission Date</th>
                <th>
                  Waiting On <span aria-hidden="true">Filter ▾</span>
                </th>
                <th className={styles.actionsHeader}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.reports.map(report => (
                <tr key={report.id}>
                  <td>
                    <div>
                      <strong>{report.name}</strong>
                      <StatusBadge status={report.status} />
                    </div>
                  </td>
                  <td>{report.submissionDate}</td>
                  <td>
                    {report.waitingOn}{' '}
                    <button
                      className={styles.sortButton}
                      aria-label={`Sort by ${report.waitingOn}`}
                    >
                      ▸
                    </button>
                  </td>
                    <td className={styles.actionsCell}>
                    <Link to={`/reports/${report.id}`} className={styles.actionLink}>
                      History
                    </Link>
                    <button
                      onClick={() => handleDownload(report.id, report.name)}
                      className={styles.actionButton}
                    >
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section className={styles.donutCard} aria-label="Report Submission Status">
          <h3>Report Submission Status</h3>
          <div className={styles.donutWrapper}>
            <svg viewBox="0 0 36 36" className={styles.donut} aria-hidden="true">
              {data.donut.reduce(
                (acc, seg, idx) => {
                  const prevOffset = acc.offset;
                  const value = seg.count / total;
                  const dashArray = `${value * 100} ${100 - value * 100}`;
                  acc.elements.push(
                    <circle
                      key={seg.status}
                      className={styles[`donutSegment${idx}`]}
                      strokeDasharray={dashArray}
                      strokeDashoffset={prevOffset}
                      cx="18"
                      cy="18"
                      r="15.915"
                      fill="transparent"
                      strokeWidth="3"
                    />
                  );
                  acc.offset -= value * 100;
                  return acc;
                },
                { elements: [] as JSX.Element[], offset: 25 }
              ).elements}
              <text x="18" y="20.35" className={styles.donutLabel}>
                {percent}%
              </text>
            </svg>
            <ul className={styles.legend}>
              {data.donut.map(seg => (
                <li key={seg.status}>
                  <span
                    className={styles.legendColor}
                    style={{
                      backgroundColor:
                        seg.status.toLowerCase() === 'submitted'
                          ? '#0f893e'
                          : seg.status.toLowerCase() === 'draft'
                          ? '#6b7280'
                          : seg.status.toLowerCase() === 'pending'
                          ? '#a15c00'
                          : '#004085'
                    }}
                  ></span>
                  <span className={styles.legendLabel}>
                    {seg.status} ({seg.count})
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className={styles.calendarCard} aria-label="Upcoming Milestones">
          <h3>Upcoming Milestones</h3>
          <div className={styles.calendar}>
            <div className={styles.calendarHeader}>
              <span>April</span>
            </div>
            <div className={styles.calendarGrid}>
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                <div key={d} className={styles.calendarDayHeader}>
                  {d}
                </div>
              ))}
              {data.milestones.map(day => (
                <div
                  key={day.date}
                  className={`${styles.calendarDay} ${
                    day.today ? styles.calendarDayToday : ''
                  }`}
                >
                  {new Date(day.date).getDate()}
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className={styles.eventsCard} aria-label="Recent Events">
          <h3>Recent Events</h3>
          <ul className={styles.eventsList}>
            {data.events.map(event => (
              <li key={event.id} className={styles.eventItem}>
                <img
                  src={event.avatar}
                  alt={`${event.user} avatar`}
                  className={styles.eventAvatar}
                />
                <div>
                  <strong>{event.user}</strong> {event.action}
                  <div className={styles.eventTime}>{event.time}</div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
};

export default Dashboard;