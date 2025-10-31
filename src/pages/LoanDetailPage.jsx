import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ApproveDeny from '../components/ApproveDeny';
import AdjustTerms from '../components/AdjustTerms';
import Communication from '../components/Communication';

// Mock data (matches LoanList data structure)
const mockLoanDetails = [
    { id: 1, name: 'Philipa Doe', amount: 5000, term: 12, rate: 5.5, status: 'Pending' },
    { id: 2, name: 'Ana Smith', amount: 10000, term: 24, rate: 4.8, status: 'Approved' },
    { id: 3, name: 'Ben Carter', amount: 7500, term: 18, rate: 6.0, status: 'Pending' },
    { id: 4, name: 'Chris Lee', amount: 12000, term: 36, rate: 5.0, status: 'Approved' },
    { id: 5, name: 'David Kim', amount: 3000, term: 6, rate: 7.0, status: 'Rejected' },
]

function LoanDetailPage() {
    // Get the loan ID from the URL (from App.jsx path="loan-officer/:loanId")
    const { loanId } = useParams(); 

    const numericLoanId = Number(loanId);

    // Find the loan based on the ID (Simulates a single API fetch)
    const loan = mockLoanDetails.find(l => l.id === numericLoanId); 
    
    if (!loan) {
        return <h1 style={{color: 'red'}}>Loan ID: {loanId} Not Found</h1>;
    }

    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            <Link to="/loan-officer" style={{ color: 'blue', textDecoration: 'underline', marginBottom: '20px', display: 'block' }}>
                &larr; Back to Loan List
            </Link>

            <h1 style={{ fontSize: '2em', fontWeight: 'bold', marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
                Review Loan Application #{loanId}
            </h1>
            
            {/* Display Core Loan Info */}
            <div style={{ marginBottom: '30px', padding: '15px', border: '1px solid #aaa', borderRadius: '5px', backgroundColor: '#f9f9f9' }}>
                <p><strong>Applicant:</strong> {loan.name}</p>
                <p><strong>Amount:</strong> ${loan.amount.toLocaleString()}</p>
                <p><strong>Status:</strong> <span style={{ fontWeight: 'bold', color: loan.status === 'Pending' ? 'orange' : 'green' }}>{loan.status}</span></p>
                <p><strong>Current Term:</strong> {loan.term} Months @ {loan.rate}%</p>
            </div>

            {/* Feature Modules */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <ApproveDeny loan={loan} /> 
                <AdjustTerms loan={loan} />
            </div>

            {/* Optional Communication Module */}
            <div style={{ marginTop: '20px', gridColumn: 'span 2' }}>
                <Communication loan={loan} />
            </div>
        </div>
    );
}

export default LoanDetailPage;