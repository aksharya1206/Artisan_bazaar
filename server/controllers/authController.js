const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/userModel');
const { findUserByEmail, findUserById, createUser: createFallbackUser } = require('../db/fallbackUserStore');
const bcrypt = require('bcrypt');

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

function getUserId(user) {
  return user._id ? user._id.toString() : user.id;
}

function createToken(user) {
  return jwt.sign(
    { id: getUserId(user), role: user.role, name: user.name, email: user.email },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

exports.register = async (req, res) => {
  try {
    const { name, email, password, role, profile_image } = req.body;
    console.log('Register request received', { email, role });
    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: 'Missing fields' });
    }

    const useMongo = mongoose.connection.readyState === 1;
    let existing;

    if (useMongo) {
      existing = await User.findOne({ email });
    } else {
      existing = await findUserByEmail(email);
    }

    console.log('Register email lookup result', { email, found: !!existing, mode: useMongo ? 'mongo' : 'fallback' });
    if (existing) {
      return res.status(400).json({ error: 'Email already in use' });
    }

    const user = useMongo
      ? await User.createWithPassword(name, email, password, role, profile_image || '')
      : await createFallbackUser({ name, email, password, role, profile_image: profile_image || '' });

    const token = createToken(user);
    console.log('User registered and JWT generated', { email, userId: getUserId(user), mode: useMongo ? 'mongo' : 'fallback' });
    return res.status(201).json({
      token,
      user: {
        id: getUserId(user),
        name: user.name,
        email: user.email,
        role: user.role,
        profile_image: user.profile_image || '',
      },
    });
  } catch (err) {
    console.error('Register error', err && err.message ? err.message : err);
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('Login request received', { email, ip: req.ip });
    if (!email || !password) {
      return res.status(400).json({ error: 'Missing fields' });
    }

    const useMongo = mongoose.connection.readyState === 1;
    const user = useMongo ? await User.findOne({ email }) : await findUserByEmail(email);

    console.log('User found/not found', { email, found: !!user, mode: useMongo ? 'mongo' : 'fallback' });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const match = useMongo
      ? await user.comparePassword(password)
      : await bcrypt.compare(password, user.password_hash);

    console.log('Password match result', { email, match });
    if (!match) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = createToken(user);
    console.log('JWT generated', { email, mode: useMongo ? 'mongo' : 'fallback' });
    return res.status(200).json({
      token,
      user: {
        id: getUserId(user),
        name: user.name,
        email: user.email,
        role: user.role,
        profile_image: user.profile_image || '',
      },
    });
  } catch (err) {
    console.error('Login error', err && err.message ? err.message : err);
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.profile = async (req, res) => {
  try {
    const useMongo = mongoose.connection.readyState === 1;
    const user = useMongo
      ? await User.findById(req.user.id).select('-password_hash')
      : await findUserById(req.user.id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const profile = {
      id: getUserId(user),
      name: user.name,
      email: user.email,
      role: user.role,
      profile_image: user.profile_image || '',
    };

    return res.json({ user: profile });
  } catch (err) {
    console.error('Profile error', err && err.message ? err.message : err);
    return res.status(500).json({ error: 'Server error' });
  }
};
