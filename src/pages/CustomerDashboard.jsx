import React from 'react';

// --- Mock Data ---
const mockCustomerLoans = [
    { 
        id: 101, 
        status: 'Active', 
        amount: 15000, 
        term: 36, 
        monthlyPayment: 450.5, 
        details: 'View Details' 
    },
    { 
        id: 102, 
        status: 'Paid Off', 
        amount: 5000, 
        term: 12, 
        monthlyPayment: 450.5, 
        details: 'Details Available' 
    },
    { 
        id: 103, 
        status: 'Pending', 
        amount: 25000, 
        term: 48, 
        monthlyPayment: 450.5, 
        details: 'Details Available' 
    }
];

// --- Reusable Loan Card Component ---
const LoanCard = ({ loan }) => {
    // Style based on status
    const statusColor = loan.status === 'Active' ? 'green' : 
                        loan.status === 'Paid Off' ? 'blue' : 
                        'orange';

    return (
        <div style={{ 
            border: `1px solid ${statusColor}`, 
            padding: '15px', 
            borderRadius: '8px', 
            marginBottom: '15px',
            backgroundColor: '#fff'
        }}>
            <h3 style={{ 
                fontSize: '1.2em', 
                fontWeight: 'bold', 
                color: statusColor,
                marginBottom: '10px' 
            }}>
                {loan.status}
            </h3>
            
            <p style={{ margin: '5px 0' }}><strong>Loan Amount:</strong> ${loan.amount.toLocaleString()}</p>
            <p style={{ margin: '5px 0' }}><strong>Term:</strong> {loan.term} Months</p>
            
            {loan.monthlyPayment && (
                <p style={{ margin: '5px 0' }}>
                    <strong>Monthly Payment:</strong> ${loan.monthlyPayment.toFixed(2)}
                </p>
            )}

            <a href={`/customer/loan/${loan.id}`} style={{ color: 'blue', textDecoration: 'underline', cursor: 'pointer', marginTop: '10px', display: 'inline-block' }}>
                {loan.details} &rarr;
            </a>
        </div>
    );
};


// --- Main Dashboard Component ---
function CustomerDashboard() {
    return (
        <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
            
            <h1 style={{ fontSize: '1.8em', fontWeight: 'bold', marginBottom: '10px' }}>
                Welcome Back, Customer!
            </h1>
            
            {/* New Loan Call to Action */}
            <div style={{ 
                marginBottom: '30px', 
                padding: '15px', 
                borderBottom: '2px solid #ccc' 
            }}>
                <h2 style={{ fontSize: '1.4em', marginBottom: '5px' }}>
                    Need a New Loan?
                </h2>
                <p style={{ color: '#555', marginBottom: '15px' }}>
                    Click below to start your secure application in minutes.
                </p>
                <button 
                    style={{ 
                        backgroundColor: '#4f46e5', 
                        color: 'white', 
                        padding: '10px 20px', 
                        borderRadius: '5px', 
                        border: 'none', 
                        cursor: 'pointer' 
                    }}
                >
                    APPLY NOW
                </button>
            </div>

            {/* Loan Overview Section */}
            <h2 style={{ fontSize: '1.6em', fontWeight: 'bold', marginBottom: '20px' }}>
                Your Loan Overview
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                {mockCustomerLoans.map(loan => (
                    <LoanCard key={loan.id} loan={loan} />
                ))}
            </div>

        </div>
    );
}

export default CustomerDashboard;