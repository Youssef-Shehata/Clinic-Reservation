

import workinghoursService from '../services/workinghoursService.js';

const workinghoursContoller= {
    getworkinghoursByBranch: async (req, res) => {
        try {
            const branchData= req.body;
            const workingHours= await workinghoursService.findByBranch(branchData.branch);
            res.status(201).json(workingHours);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    getworkinghoursByDay: async (req, res) => {
        try {
            const dayData= req.body;
            const workingHours= await workinghoursService.findByDay(dayData.day);
            res.status(201).json(workingHours);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
    getworkinghoursByTime: async (req, res) => {
        try {
            const timeData= req.body;
            const workingHours= await workinghoursService.findByTime(timeData.time);
            res.status(201).json(workingHours);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}
export default workinghoursContoller;
