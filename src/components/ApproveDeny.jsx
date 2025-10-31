import React, { useState } from 'react';
// import axios from 'axios'; // For future API integration

function ApproveDeny({ loan }) {
    const [comment, setComment] = useState('');
    const [error, setError] = useState('');

    const handleAction = async (action) => {
        if (action === 'deny' && !comment) {
            setError('Denial comment is required');
            return;
        }
        // Simulate API call
        try {
            // await axios.post(`/api/loan/${loan.id}/${action}`, { comment });
            alert(`Loan ${action}ed successfully`);
            setComment('');
            setError('');
        } catch (err) {
            setError('Action failed. Please try again.');
        }
    };

    return (
        <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '5px', backgroundColor: '#fff' }}>
            <h3 style={{ fontSize: '1.25em', fontWeight: 'bold' }}>Loan ID: {loan.id}</h3>
            <p>Applicant: {loan.name}, Amount: ${loan.amount}</p>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            
            {loan.status === 'Pending' && (
                <>
                    <div style={{ marginTop: '10px' }}>
                        <label style={{ display: 'block', color: '#333' }}>Denial Comment (if applicable)</label>
                        <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '5px' }}
                            placeholder="Enter reason for denial"
                        />
                    </div>
                    <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                        <button
                            onClick={() => handleAction('approve')}
                            style={{ backgroundColor: 'green', color: 'white', padding: '8px 15px', borderRadius: '5px', border: 'none', cursor: 'pointer' }}
                        >
                            Approve
                        </button>
                        <button
                            onClick={() => handleAction('deny')}
                            style={{ backgroundColor: 'red', color: 'white', padding: '8px 15px', borderRadius: '5px', border: 'none', cursor: 'pointer' }}
                        >
                            Deny
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
export default ApproveDeny;