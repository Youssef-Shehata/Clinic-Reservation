import branchService from "../services/branchService.js";

const branchController = {
  createBranch: async (req, res) => {
    try {
      const branchData = req.body;
      const newBranch = await branchService.createBranch(branchData);
      res.status(200).json(newBranch);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getBranches: async (req, res) => {
    try {
      const branches = await branchService.listBranches();
      res.status(200).json(branches);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
};
export default branchController;
