import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: ['Work', 'Internship', 'Hackathon', 'Achievement'],
      default: 'Work',
      index: true,
    },
    organization: {
      type: String,
      required: [true, 'Organization is required'],
      trim: true,
      maxlength: 120,
    },
    role: {
      type: String,
      required: [true, 'Role or title is required'],
      trim: true,
      maxlength: 140,
    },
    location: {
      type: String,
      trim: true,
      maxlength: 100,
      default: 'Remote',
    },
    periodLabel: {
      type: String,
      required: [true, 'Date period label is required'],
      trim: true,
      maxlength: 80,
    },
    startDate: {
      type: Date,
      default: null,
    },
    endDate: {
      type: Date,
      default: null,
    },
    isCurrent: {
      type: Boolean,
      default: false,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: 1600,
    },
    highlights: {
      type: [String],
      default: [],
    },
    technologies: {
      type: [String],
      default: [],
    },
    link: {
      type: String,
      trim: true,
      default: '',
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

experienceSchema.index({ order: 1, startDate: -1, createdAt: -1 });

export const Experience = mongoose.model('Experience', experienceSchema);
