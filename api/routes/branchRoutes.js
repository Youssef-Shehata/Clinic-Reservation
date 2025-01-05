
import express from 'express';
import branchController from '../controllers/branchController.js';

const router = express.Router();

router.post('/', branchController.createBranch);


export default router;
