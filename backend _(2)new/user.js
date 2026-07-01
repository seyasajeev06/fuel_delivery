import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, required: true, default: 'customer' },
    firstName: { type: String, default: '' },
    lastName: { type: String, default: '' },
    country: { type: String, default: '' },
    state: { type: String, default: '' },
    district: { type: String, default: '' },
    phoneNumber: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('User', userSchema, 'user');