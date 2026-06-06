const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password_hash: { type: String, required: true },
  role: { type: String, enum: ['artisan', 'volunteer', 'customer'], required: true },
  profile_image: { type: String },
  created_at: { type: Date, default: Date.now },
});

UserSchema.statics.createWithPassword = async function (name, email, password, role, profile_image) {
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  const user = new this({ name, email, password_hash: hash, role, profile_image });
  return user.save();
};

UserSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password_hash);
};

module.exports = mongoose.model('User', UserSchema);
