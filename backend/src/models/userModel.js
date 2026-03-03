const pool = require('../config/db');

async function findByEmail(email) {
  const [rows] = await pool.execute('SELECT * FROM admin_users WHERE email = ?', [email]);
  return rows[0];
}

async function listUsers() {
  const [rows] = await pool.execute('SELECT id, name, email, role, active, created_at FROM admin_users ORDER BY id DESC');
  return rows;
}

async function createUser({ name, email, passwordHash, role }) {
  const [result] = await pool.execute(
    'INSERT INTO admin_users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
    [name, email, passwordHash, role]
  );
  return result.insertId;
}

async function updateUser(id, { name, email, role, active }) {
  await pool.execute(
    'UPDATE admin_users SET name = ?, email = ?, role = ?, active = ? WHERE id = ?',
    [name, email, role, active, id]
  );
}

async function deleteUser(id) {
  await pool.execute('DELETE FROM admin_users WHERE id = ?', [id]);
}

module.exports = {
  findByEmail,
  listUsers,
  createUser,
  updateUser,
  deleteUser
};
