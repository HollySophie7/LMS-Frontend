import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import CustomerDashboard from './pages/CustomerDashboard';
import LoanOfficerPage from './pages/LoanOfficerPage';
import LoanDetailPage from './pages/LoanDetailPage'; 
import DelinquencyPage from './pages/DelinquencyPage'; 

const TestPage = () => <h2 style={{color: 'green', padding: '20px'}}>LAYOUT IS WORKING!</h2>;
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Load the actual dashboard component */}
        <Route index element={<CustomerDashboard />} />

        {/* Loan Officer Module */}
        <Route path="loan-officer" element={<LoanOfficerPage />} />

        {/* Loan Detail Page */}
        <Route path="loan-officer/:loanId" element={<LoanDetailPage />} />

        {/* Delinquency Management Page */}
        <Route path="delinquency" element={<DelinquencyPage />} />

        {/* Catch-all for 404s (Good practice) */}
        <Route path="*" element={<h1>404 | Page Not Found</h1>} />
        
      </Route>
    </Routes>
  );
}
