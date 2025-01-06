import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import DoctorsPage from './components/DoctorsPage';
import ReservationsPage from './components/ReservationsPage';
import SessionsPage from './components/sessionsPage';

function App() {
    return (
        <Router>
            <nav>
                <ul>
                    <li>
                        <Link to="/doctors">Doctors</Link>
                    </li>
                    <li>
                        <Link to="/reservations">Reservations</Link>
                    </li>
                    <li>
                        <Link to="/sessions">Today's Sessions</Link>
                    </li>
                </ul>
            </nav>

            <Routes>
                <Route path="/doctors" element={<DoctorsPage />} />
                <Route path="/reservations" element={<ReservationsPage />} />
                <Route path="/sessions" element={<SessionsPage />} />
            </Routes>
        </Router>
    );
}

export default App;
