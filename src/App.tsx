import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import Toast from './components/Toast/Toast';

const Dashboard = React.lazy(() => import('./routes/Dashboard/Dashboard'));
const Reports = React.lazy(() => import('./routes/Reports/Reports'));
const ReportDetail = React.lazy(() => import('./routes/ReportDetail/ReportDetail'));
const NotFound = React.lazy(() => import('./routes/NotFound'));

const App: React.FC = () => {
  return (
    <div className="appContainer">
      <Sidebar />
      <div className="mainContent">
        <Header />
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/reports/:id" element={<ReportDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <Toast />
      </div>
    </div>
  );
};

export default App;