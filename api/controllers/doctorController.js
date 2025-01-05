import doctorService from '../services/doctorService.js';

const doctorController = {
    getAllDoctors: async (req, res) => {
        try {
            const doctors = await doctorService.getAllDoctors();
            res.status(200).json(doctors);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
    createDoctor: async (req, res) => {
        try {
            const doctorData = req.body;
            console.log(req.body)
            const newDoctor = await doctorService.createDoctor(doctorData);
            res.status(201).json(newDoctor);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    updateDoctor: async (req, res) => {
        try {
            const { id } = req.params;
            const doctorData = req.body;
            const updatedDoctor = await doctorService.updateDoctor(id, doctorData);
            if (!updatedDoctor) {
                return res.status(404).json({ error: 'Doctor not found' });
            }
            res.status(200).json(updatedDoctor);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
    deleteDoctor: async (req, res) => {
        try {
            const { id } = req.params;
            const deletedDoctor = await doctorService.deleteDoctor(id);
            if (!deletedDoctor) {
                return res.status(404).json({ error: 'Doctor not found' });
            }
            res.status(200).json({ message: 'Doctor deleted successfully' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
};

export default doctorController;
