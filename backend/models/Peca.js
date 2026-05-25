import pool from '../database/connection.js';

export default class Peca {
  static async create({ nome, codigo, categoria, marca, quantidade, valor_unitario, quantidade_minima, fornecedor_id }) {
    const [result] = await pool.query(
      'INSERT INTO pecas (nome, codigo, categoria, marca, quantidade, valor_unitario, quantidade_minima, fornecedor_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [nome, codigo, categoria, marca, quantidade, valor_unitario, quantidade_minima, fornecedor_id]
    );
    return result.insertId;
  }

  static async findAll() {
    const [rows] = await pool.query('SELECT * FROM pecas');
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query('SELECT * FROM pecas WHERE id = ?', [id]);
    return rows[0];
  }

  static async update(id, data) {
    const fields = Object.keys(data).map(key => `${key} = ?`).join(', ');
    const values = Object.values(data);
    await pool.query(`UPDATE pecas SET ${fields} WHERE id = ?`, [...values, id]);
  }

  static async delete(id) {
    await pool.query('DELETE FROM pecas WHERE id = ?', [id]);
  }
}
