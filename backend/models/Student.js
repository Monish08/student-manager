const mongoose = require('mongoose');

const badgeSchema = new mongoose.Schema(
  {
    key: String,
    label: String,
    icon: String,
    earnedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [80, 'Name must be under 80 characters'],
    },

    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Please provide a valid email address',
      ],
    },

    grade: {
      type: String,
      required: [true, 'Grade is required'],
      uppercase: true,
      enum: {
        values: ['A', 'B', 'C', 'D', 'F'],
        message: 'Grade must be one of A, B, C, D, F',
      },
    },

    points: {
      type: Number,
      default: 0,
    },

    xp: {
      type: Number,
      default: 0,
    },

    level: {
      type: Number,
      default: 1,
    },

    badges: {
      type: [badgeSchema],
      default: [],
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

studentSchema.index({
  name: 'text',
  email: 'text',
});

module.exports = mongoose.model(
  'Student',
  studentSchema
);