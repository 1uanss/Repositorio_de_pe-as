import Peca from '../models/Peca.js';

export const createPeca = async (req, res) => {
  try {
    const id = await Peca.create(req.body);
    res.status(201).json({ id });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getPecas = async (req, res) => {
  const pecas = await Peca.findAll();
  res.json(pecas);
};

export const getPeca = async (req, res) => {
  const peca = await Peca.findById(req.params.id);
  if (!peca) return res.status(404).json({ message: 'Peça não encontrada' });
  res.json(peca);
};

export const updatePeca = async (req, res) => {
  try {
    await Peca.update(req.params.id, req.body);
    res.json({ message: 'Peça atualizada' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deletePeca = async (req, res) => {
  try {
    await Peca.delete(req.params.id);
    res.json({ message: 'Peça excluída' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
