const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');
const { randomUUID } = require('crypto');

const dataDir = path.join(__dirname, '../data');
const usersFile = path.join(dataDir, 'users.json');

function ensureDataFile() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(usersFile)) {
    fs.writeFileSync(usersFile, '[]', 'utf-8');
  }
}

function loadUsers() {
  ensureDataFile();
  const raw = fs.readFileSync(usersFile, 'utf-8');
  try {
    return JSON.parse(raw);
  } catch (err) {
    fs.writeFileSync(usersFile, '[]', 'utf-8');
    return [];
  }
}

function saveUsers(users) {
  ensureDataFile();
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2), 'utf-8');
}

async function findUserByEmail(email) {
  const users = loadUsers();
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase()) || null;
}

async function findUserById(id) {
  const users = loadUsers();
  return users.find((user) => user.id === id) || null;
}

async function createUser({ name, email, password, role, profile_image }) {
  const existing = await findUserByEmail(email);
  if (existing) {
    throw new Error('Email already in use');
  }

  const hash = await bcrypt.hash(password, 10);
  const user = {
    id: randomUUID(),
    name,
    email,
    password_hash: hash,
    role,
    profile_image: profile_image || '',
    created_at: new Date().toISOString(),
  };

  const users = loadUsers();
  users.push(user);
  saveUsers(users);
  return user;
}

module.exports = {
  findUserByEmail,
  findUserById,
  createUser,
};
