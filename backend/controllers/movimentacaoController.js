import Movimentacao from '../models/Movimentacao.js';

export const registrarMovimentacao = async (req, res) => {
  try {
    const id = await Movimentacao.registrar({ ...req.body, usuario_id: req.user.id });
    res.status(201).json({ id });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const listarMovimentacoes = async (req, res) => {
  try {
    const { dataInicio, dataFim, peca_id, tipo } = req.query;
    const movimentacoes = await Movimentacao.listar({ dataInicio, dataFim, peca_id, tipo });
    res.json(movimentacoes);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
