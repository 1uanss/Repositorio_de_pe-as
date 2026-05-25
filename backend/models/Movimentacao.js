import pool from '../database/connection.js';

export default class Movimentacao {
  static async registrar({ tipo, peca_id, quantidade, usuario_id }) {
    const [result] = await pool.query(
      'INSERT INTO movimentacoes (tipo, peca_id, quantidade, usuario_id) VALUES (?, ?, ?, ?)',
      [tipo, peca_id, quantidade, usuario_id]
    );
    return result.insertId;
  }

  static async listar({ dataInicio, dataFim, peca_id, tipo }) {
    let query = 'SELECT m.*, p.nome as nome_peca, u.nome as responsavel FROM movimentacoes m JOIN pecas p ON m.peca_id = p.id LEFT JOIN usuarios u ON m.usuario_id = u.id WHERE 1=1';
    const params = [];
    if (dataInicio) { query += ' AND m.data >= ?'; params.push(dataInicio); }
    if (dataFim) { query += ' AND m.data <= ?'; params.push(dataFim); }
    if (peca_id) { query += ' AND m.peca_id = ?'; params.push(peca_id); }
    if (tipo) { query += ' AND m.tipo = ?'; params.push(tipo); }
    query += ' ORDER BY m.data DESC';
    const [rows] = await pool.query(query, params);
    return rows;
  }
}
