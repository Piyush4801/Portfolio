import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema(
  {
    institution: {
      type: String,
      required: [true, 'Institution name is required'],
      trim: true,
      maxlength: 140,
    },
    degree: {
      type: String,
      required: [true, 'Degree is required'],
      trim: true,
      maxlength: 140,
    },
    fieldOfStudy: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    location: {
      type: String,
      trim: true,
      maxlength: 100,
      default: '',
    },
    periodLabel: {
      type: String,
      required: [true, 'Period label is required'],
      trim: true,
      maxlength: 80,
    },
    grade: {
      type: String,
      trim: true,
      maxlength: 40,
      default: '',
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1200,
      default: '',
    },
    coursework: {
      type: [String],
      default: [],
    },
    achievements: {
      type: [String],
      default: [],
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

educationSchema.index({ order: 1, createdAt: -1 });

export const Education = mongoose.model('Education', educationSchema);
