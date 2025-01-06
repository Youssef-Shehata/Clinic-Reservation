// src/components/DoctorsPage.js
import axios from 'axios';
import React, { useState ,useEffect} from 'react';
import DoctorCard from './DoctorCard';
import DoctorForm from './AddDoctorForm';
import '../styles.css';

const DoctorsPage = () => {
    const [doctors, setDoctors] = useState([]); // List of doctors fetched from the API

    useEffect(() => {
        // Fetch doctors
        axios.get('http://localhost:8080/doctors')
            .then((response) => {
                setDoctors(response.data);
            })
            .catch((error) => console.error('Error fetching doctors:', error));
    }, []);


    const [showForm, setShowForm] = useState(false);

    const handleAddDoctor = (newDoctor) => {
        setDoctors([...doctors, newDoctor]);
    };

    const handleDeleteDoctor = async (id) => {

        setDoctors(doctors.filter((doctor) => doctor.id !== id));
        axios.delete('http://localhost:8080/doctors', {params:{id:id}})
            .then((response) => {
                setDoctors(response.data);
            })
            .catch((error) => console.error('Error fetching doctors:', error));
    };

    return (
        <div className="doctors-page">
            <button className="add-doctor-button" onClick={() => setShowForm(true)}>
                Add Doctor
            </button>

            {showForm && (
                <DoctorForm
                    onAddDoctor={handleAddDoctor}
                    onClose={() => setShowForm(false)}
                />
            )}

            <div className="doctor-list">
                {doctors.map((doctor) => (
                    <DoctorCard
                        key={doctor.id}
                        doctor={doctor}
                        onDelete={handleDeleteDoctor}
                    />
                ))}
            </div>
        </div>
    );
};

export default DoctorsPage;
