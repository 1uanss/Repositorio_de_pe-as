import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const login = async (req, res) => {
  const { email, senha } = req.body;
  const user = await User.findByEmail(email);
  if (!user) return res.status(400).json({ message: 'Usuário não encontrado' });

  const valid = await bcrypt.compare(senha, user.senha);
  if (!valid) return res.status(400).json({ message: 'Senha inválida' });

  const token = jwt.sign({ id: user.id, tipo: user.tipo, nome: user.nome }, process.env.JWT_SECRET, { expiresIn: '8h' });
  res.json({ token, user: { id: user.id, nome: user.nome, tipo: user.tipo } });
};

export const register = async (req, res) => {
  const { nome, email, senha, tipo } = req.body;
  const existing = await User.findByEmail(email);
  if (existing) return res.status(400).json({ message: 'E-mail já cadastrado' });
  const hash = await bcrypt.hash(senha, 10);
  const id = await User.create({ nome, email, senha: hash, tipo });
  res.status(201).json({ id, nome, email, tipo });
};
