import express from 'express';
import { authenticateToken } from '../middlewares/auth.js';
import { createPeca, getPecas, getPeca, updatePeca, deletePeca } from '../controllers/pecaController.js';

const router = express.Router();

router.get('/', authenticateToken, getPecas);
router.get('/:id', authenticateToken, getPeca);
router.post('/', authenticateToken, createPeca);
router.put('/:id', authenticateToken, updatePeca);
router.delete('/:id', authenticateToken, deletePeca);

export default router;
