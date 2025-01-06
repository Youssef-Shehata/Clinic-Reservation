// src/components/DoctorForm.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BranchComponent from './BranchComponent';

const DoctorForm = () => {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        img_url: '',
        email: '',
        phone_number: '',
        password: '',
        branches: [],
    });

    const [branches, setBranches] = useState([]); // All branches fetched from the API
    const [availableBranches, setAvailableBranches] = useState([]); // Branches available for selection
    const [branchComponents, setBranchComponents] = useState([0]); // Track branch components
    const [doctors, setDoctors] = useState([]); // List of doctors fetched from the API

    // Fetch branches and doctors from the API
    useEffect(() => {
        // Fetch branches
        axios.get('http://localhost:8080/branches')
            .then((response) => {
                let branches = response.data
                console.log(branches)
                setBranches(branches);
                setAvailableBranches(branches); // Initially, all branches are available
            })
            .catch((error) => console.error('Error fetching branches:', error));

        // Fetch doctors
        axios.get('http://localhost:8080/doctors')
            .then((response) => {
                setDoctors(response.data);
            })
            .catch((error) => console.error('Error fetching doctors:', error));
    }, []);

    // Handle form input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value.trimEnd().toLowerCase()});
    };

    // Handle branch component changes
    const handleBranchChange = (index, branchData) => {
        const updatedBranches = [...formData.branches];
        updatedBranches[index] = branchData;
        setFormData({ ...formData, branches: updatedBranches });

        // Update available branches
        const selectedBranches = updatedBranches.map((branch) => branch.branch_id);
        setAvailableBranches(branches.filter((branch) => !selectedBranches.includes(branch.id)));
    };

    // Add a new branch component
    const handleAddBranch = () => {
        setBranchComponents([...branchComponents, branchComponents.length]);
    };

    // Delete a branch component
    const handleDeleteBranch = (index) => {
        const updatedBranches = formData.branches.filter((_, i) => i !== index);
        setFormData({ ...formData, branches: updatedBranches });

        const updatedComponents = branchComponents.filter((_, i) => i !== index);
        setBranchComponents(updatedComponents);

        // Update available branches
        const selectedBranches = updatedBranches.map((branch) => branch.branch_id);
        setAvailableBranches(branches.filter((branch) => !selectedBranches.includes(branch.id)));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newDoctor = {
            ...formData,
            doctor_id: Math.floor(Math.random() * (1000- 2) + 2),
            branches: formData.branches.map((branch) => ({
                branch_id: branch.branch_id,
                start_time: branch.start_time,
                end_time: branch.end_time,
                days: branch.days,
            })),
        };

        axios.post('http://localhost:8080/doctors', newDoctor)
            .then((response) => {
                console.log('New doctor added:', response.data);
                alert('Doctor added successfully!');
            })
            .catch((error) => {
                console.error('Error adding doctor:', error);
                alert('Failed to add doctor, make sure a doctor cant be in 2 branches in the same day.');
            });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>First Name:</label>
                <input
                    type="text"
                    name="first_name"
                    value={formData.first_name.toLowerCase().trimEnd()}
                    onChange={handleInputChange}
                    required
                />
            </div>
            <div>
                <label>Last Name:</label>
                <input
                    type="text"
                    name="last_name"
                    value={formData.last_name.toLowerCase().trimEnd()}
                    onChange={handleInputChange}
                    required
                />
            </div>
            <div>
                <label>Image URL:</label>
                <input
                    type="text"
                    name="img_url"
                    value={formData.img_url}
                    onChange={handleInputChange}
                    required
                />
            </div>
            <div>
                <label>Email:</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                />
            </div>
            <div>
                <label>Phone Number:</label>
                <input
                    type="tel"
                    name="phone_number"
                    value={formData.phone_number}
                    onChange={handleInputChange}
                    pattern="[0-9]{10}"
                    required
                />
            </div>
            <div>
                <label>Password:</label>
                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    minLength="8"
                    required
                />
            </div>

            {branchComponents.map((_, index) => (
                <BranchComponent
                    key={index}
                    index={index}
                    availableBranches={availableBranches}
                    onChange={handleBranchChange}
                    onDelete={handleDeleteBranch}
                />
            ))}

            <button type="button" onClick={handleAddBranch}>
                Add Another Branch
            </button>

            <button type="submit">Submit</button>
        </form>
    );
};

export default DoctorForm;
