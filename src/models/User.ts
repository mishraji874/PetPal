
import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'Please provide your first name.'],
  },
  lastName: {
    type: String,
    required: [true, 'Please provide your last name.'],
  },
  email: {
    type: String,
    required: [true, 'Please provide an email.'],
    unique: true,
    match: [/.+@.+\..+/, 'Please enter a valid email.'],
  },
  password: {
    type: String,
    required: [true, 'Please provide a password.'],
  },
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
