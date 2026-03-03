import bcrypt from 'bcryptjs';
import pool from '../config/db.js';
import { HttpError } from '../utils/httpError.js';
import { logAudit } from '../services/auditService.js';

export async function listAdminUsers(req, res, next) {
  try {
    const [rows] = await pool.query(
      `SELECT id, full_name, email, role, status, created_at FROM admin_users ORDER BY created_at DESC`
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
}

export async function createAdminUser(req, res, next) {
  try {
    const { fullName, email, password, role = 'operator' } = req.body;
    if (!fullName || !email || !password) throw new HttpError(400, 'fullName, email y password son requeridos');

    const passwordHash = await bcrypt.hash(password, 12);
    const [result] = await pool.execute(
      `INSERT INTO admin_users (full_name, email, password_hash, role)
       VALUES (?, ?, ?, ?)`,
      [fullName, email, passwordHash, role]
    );

    await logAudit(req.user.id, 'ADMIN_USER_CREATED', { id: result.insertId, email, role });
    res.status(201).json({ id: result.insertId, fullName, email, role });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') return next(new HttpError(409, 'Email ya registrado'));
    return next(error);
  }
}

export async function updateAdminUser(req, res, next) {
  try {
    const { id } = req.params;
    const { fullName, role, status } = req.body;
    const [result] = await pool.execute(
      `UPDATE admin_users SET full_name = COALESCE(?, full_name), role = COALESCE(?, role), status = COALESCE(?, status)
       WHERE id = ?`,
      [fullName || null, role || null, status || null, id]
    );

    if (!result.affectedRows) throw new HttpError(404, 'Usuario no encontrado');

    await logAudit(req.user.id, 'ADMIN_USER_UPDATED', { id, fullName, role, status });
    res.json({ message: 'Actualizado' });
  } catch (error) {
    next(error);
  }
}

export async function deleteAdminUser(req, res, next) {
  try {
    const { id } = req.params;
    const [result] = await pool.execute(`DELETE FROM admin_users WHERE id = ?`, [id]);
    if (!result.affectedRows) throw new HttpError(404, 'Usuario no encontrado');

    await logAudit(req.user.id, 'ADMIN_USER_DELETED', { id });
    res.json({ message: 'Eliminado' });
  } catch (error) {
    next(error);
  }
}
