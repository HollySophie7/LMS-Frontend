import React, { useState } from 'react';
// import axios from 'axios'; // For future API integration

function AdjustTerms({ loan }) {
    // Assume loan object has term and rate properties
    const [term, setTerm] = useState(loan.term); 
    const [rate, setRate] = useState(loan.rate || 5);
    const [error, setError] = useState('');

    const handleSave = async () => {
        if (term <= 0 || rate <= 0) {
            setError('Term and rate must be positive');
            return;
        }
        // Simulate API call
        try {
            // await axios.patch(`/api/loan/${loan.id}/terms`, { term, rate });
            alert('Loan terms updated successfully');
            setError('');
        } catch (err) {
            setError('Update failed. Please try again.');
        }
    };

    return (
        <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '5px', backgroundColor: '#fff' }}>
            <h3 style={{ fontSize: '1.25em', fontWeight: 'bold' }}>Adjust Loan Terms (ID: {loan.id})</h3>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div style={{ marginBottom: '10px' }}>
                <label style={{ display: 'block', color: '#333' }}>Term (Months)</label>
                <input
                    type="number"
                    value={term}
                    onChange={(e) => setTerm(e.target.value)}
                    style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '5px' }}
                    placeholder="Enter term"
                />
            </div>
            <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', color: '#333' }}>Interest Rate (%)</label>
                <input
                    type="number"
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '5px' }}
                    placeholder="Enter rate"
                />
            </div>
            <button
                onClick={handleSave}
                style={{ backgroundColor: 'blue', color: 'white', padding: '8px 15px', borderRadius: '5px', border: 'none', cursor: 'pointer' }}
            >
                Save Changes
            </button>
        </div>
    );
}
export default AdjustTerms;