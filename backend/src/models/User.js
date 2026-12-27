import mongoose from 'mongoose';

// 10 to 15 digits, optionally starting with + and separated by single spaces.
export const PHONE_PATTERN = /^\+?(\d ?){9,14}\d$/;

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
      match: /^\S+@\S+\.\S+$/,
    },
    // Holds the bcrypt hash only (Phase 4). Excluded from queries by default.
    password: { type: String, required: true, select: false },
    phone: { type: String, required: true, trim: true, match: PHONE_PATTERN },
    role: { type: String, enum: ['customer', 'admin'], default: 'customer' },
  },
  { timestamps: true },
);

// Second safeguard: never serialise the hash, even if a query selected it.
userSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret.password;
    delete ret.__v;
    return ret;
  },
});

export const User = mongoose.model('User', userSchema);
