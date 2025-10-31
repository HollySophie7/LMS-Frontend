import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';

const ITEMS_PER_PAGE = 5; 

// Mock data (extended to enable pagination)
const mockLoans = [
    { id: 1, name: 'Philipa Doe', amount: 5000, term: 12, status: 'Pending' },
    { id: 2, name: 'Ana Smith', amount: 10000, term: 24, status: 'Approved' },
    { id: 3, name: 'Ben Carter', amount: 7500, term: 18, status: 'Pending' },
    { id: 4, name: 'Chris Lee', amount: 12000, term: 36, status: 'Approved' },
    { id: 5, name: 'David Kim', amount: 3000, term: 6, status: 'Rejected' },
    { id: 6, name: 'Eva Green', amount: 9000, term: 30, status: 'Pending' },
    { id: 7, name: 'Frank White', amount: 6000, term: 12, status: 'Approved' },
    { id: 8, name: 'Grace Hall', amount: 4000, term: 18, status: 'Pending' },
];

function LoanList() {
    const [loans, setLoans] = useState([]);
    const [filter, setFilter] = useState('all');
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        // Simulate API call and delay
        setTimeout(() => {
            setLoans(mockLoans);
            setLoading(false);
        }, 500);
    }, []);

    // 1. Filter Logic (useMemo keeps this efficient)
    const filteredLoans = useMemo(() => {
        return filter === 'all'
            ? loans
            : loans.filter((loan) => loan.status === filter);
    }, [loans, filter]);
    
    // 2. Pagination Logic
    const totalPages = Math.ceil(filteredLoans.length / ITEMS_PER_PAGE);
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    const loansToDisplay = filteredLoans.slice(startIndex, endIndex);

    if (loading) {
        return <div style={{ textAlign: 'center', padding: '20px' }}>Loading applications...</div>;
    }

    return (
        <div style={{ maxWidth: '900px', margin: '20px auto', backgroundColor: 'white', padding: '20px', borderRadius: '5px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h2 style={{ fontSize: '1.5em', fontWeight: 'bold', marginBottom: '15px' }}>Loan Applications</h2>
            
            {/* Filter and Count */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <select
                    value={filter}
                    onChange={(e) => { setFilter(e.target.value); setPage(1); }} // Reset page on filter change
                    style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '5px' }}
                >
                    <option value="all">All ({loans.length})</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                </select>
                <p style={{ fontSize: '0.9em', color: '#666' }}>
                    Showing {loansToDisplay.length} of {filteredLoans.length} total.
                </p>
            </div>
            
            {/* Table */}
            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
                <thead style={{ backgroundColor: '#f7f7f7' }}>
                    <tr>
                        <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Applicant Name</th>
                        <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Amount ($)</th>
                        <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Term (Months)</th>
                        <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Status</th>
                        <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {loansToDisplay.map((loan) => (
                        <tr key={loan.id} style={{ borderBottom: '1px solid #eee' }}>
                            <td style={{ padding: '10px', border: '1px solid #ddd' }}>{loan.name}</td>
                            <td style={{ padding: '10px', border: '1px solid #ddd' }}>${loan.amount.toLocaleString()}</td>
                            <td style={{ padding: '10px', border: '1px solid #ddd' }}>{loan.term}</td>
                            <td style={{ padding: '10px', border: '1px solid #ddd' }}>{loan.status}</td>
                            <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>
                                <Link
                                    to={`/loan-officer/${loan.id}`} 
                                    style={{ backgroundColor: '#4f46e5', color: 'white', padding: '5px 10px', borderRadius: '5px', textDecoration: 'none' }}
                                >
                                    View
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <button
                        onClick={() => setPage((p) => Math.max(p - 1, 1))}
                        style={{ padding: '8px 15px', backgroundColor: page === 1 ? '#ccc' : '#666', color: 'white', borderRadius: '5px', cursor: page === 1 ? 'not-allowed' : 'pointer' }}
                        disabled={page === 1}
                    >
                        Previous Page
                    </button>
                    <span style={{ fontSize: '0.9em', color: '#666' }}>
                        Page {page} of {totalPages}
                    </span>
                    <button
                        onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                        style={{ padding: '8px 15px', backgroundColor: page === totalPages ? '#ccc' : '#4f46e5', color: 'white', borderRadius: '5px', cursor: page === totalPages ? 'not-allowed' : 'pointer' }}
                        disabled={page === totalPages}
                    >
                        Next Page
                    </button>
                </div>
            )}
        </div>
    );
}

export default LoanList;