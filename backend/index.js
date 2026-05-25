import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import pecasRoutes from './routes/pecas.js';
import movimentacoesRoutes from './routes/movimentacoes.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

app.use('/api/pecas', pecasRoutes);

app.use('/api/movimentacoes', movimentacoesRoutes);

app.get('/', (req, res) => {
  res.send('TechStock API rodando');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
