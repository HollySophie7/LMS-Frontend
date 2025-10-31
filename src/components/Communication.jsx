import React, { useState } from 'react';
// import axios from 'axios'; // For future API integration

function Communication({ loan }) {
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSend = async () => {
        if (!message) {
            setError('Message is required');
            return;
        }
        // Simulate API call
        try {
            // await axios.post(`/api/loan/${loan.id}/notify`, { message });
            alert('Notification sent successfully');
            setMessage('');
            setError('');
        } catch (err) {
            setError('Failed to send notification. Please try again.');
        }
    };

    return (
        <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '5px', backgroundColor: '#fff' }}>
            <h3 style={{ fontSize: '1.25em', fontWeight: 'bold' }}>Notify Customer (Loan ID: {loan.id})</h3>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', color: '#333' }}>Message</label>
                <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '5px' }}
                    placeholder="Enter notification message"
                />
            </div>
            <button
                onClick={handleSend}
                style={{ backgroundColor: '#1a75ff', color: 'white', padding: '8px 15px', borderRadius: '5px', border: 'none', cursor: 'pointer' }}
            >
                Send Notification
            </button>
        </div>
    );
}
export default Communication;