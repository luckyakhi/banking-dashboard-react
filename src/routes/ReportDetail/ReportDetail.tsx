import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import styles from './ReportDetail.module.css';
import { useToastStore } from '../../components/Toast/ToastStore';

interface HistoryEntry {
  id: string;
  action: string;
  date: string;
}

interface ReportDetail {
  id: string;
  name: string;
  status: string;
  submissionDate: string;
  waitingOn: string;
  history: HistoryEntry[];
}

const ReportDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToast } = useToastStore();
  const { data } = useQuery<ReportDetail>(['report', id], async () => {
    const res = await fetch(`/api/reports/${id}`);
    if (!res.ok) throw new Error('Failed to fetch report detail');
    return res.json();
  });

  const handleDownload = async () => {
    try {
      const res = await fetch(`/api/reports/${id}/download`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `${data?.name.replace(/\s+/g, '_')}.csv`;
      anchor.click();
      URL.revokeObjectURL(url);
      addToast('Download started');
    } catch {
      addToast('Download failed');
    }
  };

  if (!data) {
    return <div className={styles.loading}>Loading...</div>;
  }

  return (
    <main className={styles.container}>
      <Link to="/reports" className={styles.backLink}>
        ← Back to Reports
      </Link>
      <h1>{data.name}</h1>
      <div className={styles.meta}>
        <StatusBadge status={data.status} />
        <div>Submission Date: {data.submissionDate}</div>
        <div>Waiting On: {data.waitingOn}</div>
      </div>
      <button onClick={handleDownload} className={styles.downloadButton}>
        Download CSV
      </button>
      <h2>History</h2>
      <ul className={styles.historyList}>
        {data.history.map(item => (
          <li key={item.id}>
            <strong>{item.date}:</strong> {item.action}
          </li>
        ))}
      </ul>
    </main>
  );
};

export default ReportDetailPage;