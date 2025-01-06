
import branchService from '../services/branchService.js';

const branchController = {
    createBranch: async (req, res) => {
        try {
            const doctorData = req.body;
            const newDoctor = await branchService.createBranch(doctorData);
            res.status(201).json(newDoctor);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
    getBranches: async (req, res) => {
        try {
            const branches= await branchService.listBranches();
            res.status(201).json(branches);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}
export default branchController;
