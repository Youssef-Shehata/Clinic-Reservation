import express from 'express';
import doctorController from '../controllers/doctorController.js';

const router = express.Router();

router.post('/', doctorController.createDoctor);
router.delete('/:id', doctorController.deleteDoctor);


router.get('/', doctorController.getAllDoctors);
router.put('/:id', doctorController.updateDoctor);

export default router;
