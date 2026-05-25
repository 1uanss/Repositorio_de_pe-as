import pool from '../database/connection.js';

export default class User {
  static async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email]);
    return rows[0];
  }

  static async create({ nome, email, senha, tipo = 'funcionario' }) {
    const [result] = await pool.query(
      'INSERT INTO usuarios (nome, email, senha, tipo) VALUES (?, ?, ?, ?)',
      [nome, email, senha, tipo]
    );
    return result.insertId;
  }
}
