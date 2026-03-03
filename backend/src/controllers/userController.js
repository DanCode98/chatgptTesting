const bcrypt = require('bcryptjs');
const userModel = require('../models/userModel');
const { auditLog } = require('../utils/audit');

async function getUsers(req, res, next) {
  try {
    const users = await userModel.listUsers();
    return res.json(users);
  } catch (error) {
    return next(error);
  }
}

async function createUser(req, res, next) {
  try {
    const { name, email, password, role } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);
    const id = await userModel.createUser({ name, email, passwordHash, role });
    await auditLog('CREATE_ADMIN_USER', { createdUserId: id }, req.user.id);
    return res.status(201).json({ id });
  } catch (error) {
    return next(error);
  }
}

async function updateUser(req, res, next) {
  try {
    await userModel.updateUser(req.params.id, req.body);
    await auditLog('UPDATE_ADMIN_USER', { updatedUserId: req.params.id }, req.user.id);
    return res.json({ message: 'Usuario actualizado' });
  } catch (error) {
    return next(error);
  }
}

async function deleteUser(req, res, next) {
  try {
    await userModel.deleteUser(req.params.id);
    await auditLog('DELETE_ADMIN_USER', { deletedUserId: req.params.id }, req.user.id);
    return res.json({ message: 'Usuario eliminado' });
  } catch (error) {
    return next(error);
  }
}

module.exports = { getUsers, createUser, updateUser, deleteUser };
