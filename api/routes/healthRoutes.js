
import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
    res.status(201).json({status:"we r good"});
}
);
export default router;
