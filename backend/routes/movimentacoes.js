import express from 'express';
import { authenticateToken } from '../middlewares/auth.js';
import { registrarMovimentacao, listarMovimentacoes } from '../controllers/movimentacaoController.js';

const router = express.Router();

router.get('/', authenticateToken, listarMovimentacoes);
router.post('/', authenticateToken, registrarMovimentacao);

export default router;
