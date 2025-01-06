import React, { useState, useEffect } from 'react';

const SessionsPage = () => {
    const [sessions, setSessions] = useState([]); // State to store session data
    const [loading, setLoading] = useState(true); // State to track loading status
    const [error, setError] = useState(null); // State to handle errors
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]); // State to store the selected date

    // Fetch session data when the selected date changes
    useEffect(() => {
        const fetchSessions = async () => {
            try {
                setLoading(true); // Set loading to true when fetching starts
                const response = await fetch(`http://localhost:8080/sessions/${selectedDate}`);

                if (!response.ok) {
                    throw new Error('Failed to fetch sessions');
                }

                const data = await response.json();
                setSessions(data); // Set the session data
            } catch (error) {
                setError(error.message); // Set the error message
            } finally {
                setLoading(false); // Set loading to false
            }
        };

        fetchSessions();
    }, [selectedDate]); // Re-fetch data when selectedDate changes

    // Handle date input change
    const handleDateChange = (e) => {
        setSelectedDate(e.target.value); // Update the selected date
    };

    if (loading) {
        return <div>Loading sessions...</div>; // Display a loading message
    }

    if (error) {
        return <div>Error: {error}</div>; // Display an error message
    }

    return (
        <div>
            <h1>Sessions</h1>

            {/* Date input field */}
            <div>
                <label>Select Date:</label>
                <input
                    type="date"
                    value={selectedDate}
                    onChange={handleDateChange}
                />
            </div>

            {/* Display sessions */}
            {sessions.length === 0 ? (
                <p>No sessions available for the selected date.</p>
            ) : (
                <div className='table'>
                    <div className='card'>
                        <span className='ss'>Type</span>
                        <span className='ss'>Price</span>
                        <span className='ss'>D Name</span>
                        <span className='ss' >Time</span>
                        <span className='ss'>Branch</span>
                    </div>
                    {sessions.map((session, index) => (
                        <div className='card' key={index}>

                            <span>{session.session_type}</span>
                            <span>{session.session_price}</span>
                            <span>{session.first_name + " " + session.last_name}</span>
                            <span >{session.time}</span>
                            <span>{session.branch_name}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SessionsPage;
