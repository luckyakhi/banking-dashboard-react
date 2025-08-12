import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import { useToastStore } from '../../components/Toast/ToastStore';
import styles from './Reports.module.css';

interface Report {
  id: string;
  name: string;
  status: string;
  submissionDate: string;
  waitingOn: string;
}

const Reports: React.FC = () => {
  const { data } = useQuery<Report[]>(['reports'], async () => {
    const res = await fetch('/api/reports');
    if (!res.ok) throw new Error('Failed to fetch reports');
    return res.json();
  });
  const [filter, setFilter] = useState<string>('All');
  const { addToast } = useToastStore();

  const uniqueNames = React.useMemo(() => {
    if (!data) return [];
    return Array.from(new Set(data.map(r => r.waitingOn)));
  }, [data]);

  const filteredReports = React.useMemo(() => {
    if (!data) return [];
    if (filter === 'All') return data;
    return data.filter(r => r.waitingOn === filter);
  }, [data, filter]);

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
    } catch {
      addToast('Download failed');
    }
  };

  return (
    <main className={styles.container}>
      <h1>Reports</h1>
      <div className={styles.filterContainer}>
        <label htmlFor="filter">Filter by Waiting On:</label>
        <select
          id="filter"
          value={filter}
          onChange={e => setFilter(e.target.value)}
        >
          <option value="All">All</option>
          {uniqueNames.map(name => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Submission Date</th>
            <th>Waiting On</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredReports.map(report => (
            <tr key={report.id}>
              <td>{report.name}</td>
              <td>
                <StatusBadge status={report.status} />
              </td>
              <td>{report.submissionDate}</td>
              <td>{report.waitingOn}</td>
              <td>
                <Link to={`/reports/${report.id}`} className={styles.link}>
                  History
                </Link>
                <button
                  onClick={() => handleDownload(report.id, report.name)}
                  className={styles.button}
                >
                  Download
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
};

export default Reports;