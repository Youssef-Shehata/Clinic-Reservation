
import express from 'express';
import sessionController from '../controllers/sessionController.js';

const router = express.Router();

router.get('/', sessionController.listSessions);
router.post('/', sessionController.addSession);

router.get('/today', sessionController.listTodaysSessions);
export default router;
