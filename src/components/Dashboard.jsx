import React, { useState, useEffect } from 'react';

// Mock data for delinquent/active loans
const mockDashboardLoans = [
    { id: 10, name: 'Olivia Baker', amount: 8000, dueDate: '2025-09-15', status: 'Overdue' },
    { id: 11, name: 'Peter King', amount: 15000, dueDate: '2025-11-20', status: 'Active' },
    { id: 12, name: 'Quinn Lee', amount: 4500, dueDate: '2025-10-05', status: 'Overdue' },
    { id: 13, name: 'Rachel Smith', amount: 7000, dueDate: '2025-12-01', status: 'Active' },
];

function Dashboard() {
    const [loans, setLoans] = useState([]);

    useEffect(() => {
        // Simulate API call
        setLoans(mockDashboardLoans);
    }, []);

    const handleStatusUpdate = (id, status) => {
        // Simulate API call to update status
        alert(`Loan ID ${id} marked as ${status}`);
        // Optionally update local state here
    };

    return (
        <div style={{ padding: '20px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h2 style={{ fontSize: '1.5em', fontWeight: 'bold', marginBottom: '20px' }}>Delinquent Loan Tracker</h2>
            
            <h3 style={{ fontSize: '1.2em', fontWeight: 'semibold', marginBottom: '10px' }}>Active & Delinquent Loans</h3>
            
            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
                <thead style={{ backgroundColor: '#f7f7f7' }}>
                    <tr>
                        <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Applicant Name</th>
                        <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Amount ($)</th>
                        <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Due Date</th>
                        <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Status</th>
                        <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {loans.map((loan) => (
                        <tr key={loan.id} style={{ borderBottom: '1px solid #eee' }}>
                            <td style={{ padding: '10px', border: '1px solid #ddd' }}>{loan.name}</td>
                            <td style={{ padding: '10px', border: '1px solid #ddd' }}>${loan.amount.toLocaleString()}</td>
                            <td style={{ padding: '10px', border: '1px solid #ddd' }}>{loan.dueDate}</td>
                            <td 
                                style={{ 
                                    padding: '10px', 
                                    border: '1px solid #ddd', 
                                    color: loan.status === 'Overdue' ? 'red' : 'green',
                                    fontWeight: 'bold'
                                }}
                            >
                                {loan.status}
                            </td>
                            <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>
                                <button
                                    onClick={() => handleStatusUpdate(loan.id, 'Recovered')}
                                    style={{ backgroundColor: 'green', color: 'white', padding: '5px 10px', borderRadius: '5px', marginRight: '5px', border: 'none', cursor: 'pointer' }}
                                >
                                    Mark Recovered
                                </button>
                                <button
                                    onClick={() => handleStatusUpdate(loan.id, 'Defaulted')}
                                    style={{ backgroundColor: 'red', color: 'white', padding: '5px 10px', borderRadius: '5px', border: 'none', cursor: 'pointer' }}
                                >
                                    Mark Defaulted
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default Dashboard;