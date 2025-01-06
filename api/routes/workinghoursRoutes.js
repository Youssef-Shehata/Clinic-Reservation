
import express from 'express';
import workinghoursController from '../controllers/wrokinghoursController.js';

const router = express.Router();

router.get('/branch', workinghoursController.getworkinghoursByBranch)
router.get('/day', workinghoursController.getworkinghoursByDay)
router.get('/time', workinghoursController.getworkinghoursByTime)

export default router;

