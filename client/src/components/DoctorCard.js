// src/components/DoctorCard.js
import React from 'react';

const DoctorCard = ({ doctor, onDelete }) => {
  return (
    <div className="doctor-card">
      <img src={doctor.img_url} alt={doctor.first_name+" " +doctor.last_name} />
      <h3>{doctor.first_name+" " +doctor.last_name}</h3>
      <button className="delete-button" onClick={() => onDelete(doctor.id)}>
        Delete
      </button>
    </div>
  );
};

export default DoctorCard;
