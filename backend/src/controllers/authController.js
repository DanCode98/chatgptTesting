import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../config/db.js';
import { HttpError } from '../utils/httpError.js';

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) throw new HttpError(400, 'email y password son requeridos');

    const [rows] = await pool.execute(
      `SELECT id, full_name, email, password_hash, role, status
       FROM admin_users
       WHERE email = ?`,
      [email]
    );

    if (!rows.length || rows[0].status !== 'active') {
      throw new HttpError(401, 'Credenciales inválidas');
    }

    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) throw new HttpError(401, 'Credenciales inválidas');

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, fullName: user.full_name },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    return res.json({ token, user: { id: user.id, fullName: user.full_name, role: user.role } });
  } catch (error) {
    return next(error);
  }
}
