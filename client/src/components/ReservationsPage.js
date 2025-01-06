import React, { useState, useEffect } from 'react';

const ReservationsPage = () => {
    const [sessionTypes, setSessionTypes] = useState([]);
    const [selectedSessionType, setSelectedSessionType] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [branches, setBranches] = useState([]);
    const [selectedBranch, setSelectedBranch] = useState('');
    const [times, setTimes] = useState([]);
    const [selectedTime, setSelectedTime] = useState('');
    const [doctors, setDoctors] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState('');
    const [ws, setWs] = useState(null);

    useEffect(() => {
        const websocket = new WebSocket('ws://localhost:8081');

        websocket.onopen = () => {
            console.log('WebSocket connected');
        };

        websocket.onmessage = (event) => {
            const message = JSON.parse(event.data);
            switch (message.type) {
                case 'INTERRUPTION':
                    console.log('interrupted');
                    break;
                case 'INITIAL_DATA':
                    const sessions = message.data.map((sess) => sess.session_type);
                    console.log(sessions);
                    setSessionTypes(sessions);
                    break;
                case 'BRANCHES':
                    const bs = Array.isArray(message.data)
                        ? message.data.map((b) => b && b.branch_name).filter(Boolean)
                        : [];
                    console.log('BRANCHES: ', bs);
                    setBranches(bs);
                    break;
                case 'TIMES':
                    setTimes(message.data);
                    break;
                case 'DOCTORS':
                    setDoctors(message.data);
                    break;
                default:
                    break;
            }
        };

        websocket.onclose = () => {
            console.log('WebSocket disconnected');
        };

        setWs(websocket);

        return () => {
            websocket.close();
        };
    }, []);

    // Handle session type selection
    const handleSessionTypeChange = (e) => {
        setSelectedSessionType(e.target.value);
    };

    // Handle date selection
    const handleDateChange = (e) => {
        const date = e.target.value;
        setSelectedDate(date);
        ws.send(JSON.stringify({ type: 'SELECT_DATE', date }));
    };

    // Handle branch selection
    const handleBranchChange = (e) => {
        const branch = e.target.value;
        setSelectedBranch(branch);
        ws.send(JSON.stringify({ type: 'SELECT_BRANCH', branch, date: selectedDate }));
    };

    // Handle time selection
    const handleTimeChange = (e) => {
        const time = e.target.value;
        setSelectedTime(time);
        ws.send(JSON.stringify({ type: 'SELECT_TIME', branch: selectedBranch, date: selectedDate, time }));
    };

    // Handle doctor selection
    const handleDoctorChange = (e) => {
        setSelectedDoctor(e.target.value);
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault()
        
        let branch = 0
        let sess = 0

        console.log(selectedBranch)
        switch (selectedBranch.trimEnd()) {
            case "New Cairo":
                branch= 2
                break
            case "Sheraton":
                branch= 3
                break
            case "Alexandria":
                branch= 1
                break
        }

        switch (selectedSessionType) {
            case "Recovery":
                sess = 1
                break
            case "Physiotherapy":
                sess = 2
                break
            case "PersonalTrainer":
                sess = 3
                break
        }
        const formData = {

            session_id: sess,
            date: selectedDate,
            branch_id: branch,
            time: selectedTime,
            doctor: selectedDoctor,
        };

        console.log('Form Data:', formData);

        try {
            const response = await fetch('http://localhost:8080/reservations', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                const result = await response.json();
                console.log(result)
                throw new Error('Failed to submit reservation');
            }

            const result = await response.json();
            console.log('Reservation submitted successfully:', result);
            alert('Reservation submitted successfully!');
        } catch (error) {
            console.error('Error submitting reservation:', error);
            alert('Failed to submit reservation. Please try again.');
        }
    };

    return (
        <div>
            <h1>Reservations</h1>

            <div>
                <label>Session Type:</label>
                <select value={selectedSessionType} onChange={handleSessionTypeChange}>
                    <option value="">Select a session type</option>
                    {sessionTypes.map((type) => (
                        <option key={type} value={type}>
                            {type}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label>Date:</label>
                <input type="date" value={selectedDate} onChange={handleDateChange} />
            </div>

            {selectedDate && (
                <div>
                    <label>Branch:</label>
                    <select value={selectedBranch} onChange={handleBranchChange}>
                        <option value="">Select a branch</option>
                        {branches.map((branch) => (
                            <option key={branch} value={branch}>
                                {branch}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {selectedBranch && (
                <div>
                    <label>Time:</label>
                    <select value={selectedTime} onChange={handleTimeChange}>
                        <option value="">Select a time</option>
                        {times.map((time) => (
                            <option key={time} value={time}>
                                {time}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {selectedTime && (
                <div>
                    <label>Doctor:</label>
                    <select value={selectedDoctor} onChange={handleDoctorChange}>
                        <option value="">Select a doctor</option>
                        {doctors.map((doctor) => (
                            <option key={doctor} value={doctor}>
                                {doctor}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            <button onClick={handleSubmit} style={{ marginTop: '20px', padding: '10px 20px' }}>
                Submit Reservation
            </button>
        </div>
    );
};

export default ReservationsPage;
