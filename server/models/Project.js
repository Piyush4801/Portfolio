import mongoose from 'mongoose';

const screenshotSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    caption: { type: String, trim: true, maxlength: 160 },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: 120,
    },
    slug: {
      type: String,
      required: [true, 'Project slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'],
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
      trim: true,
      maxlength: 260,
    },
    overview: {
      type: String,
      required: [true, 'Project overview is required'],
      trim: true,
      maxlength: 3000,
    },
    problemStatement: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
    solution: {
      type: String,
      trim: true,
      maxlength: 2500,
    },
    architecture: {
      type: String,
      trim: true,
      maxlength: 2500,
    },
    keyFeatures: {
      type: [String],
      default: [],
    },
    challenges: {
      type: [String],
      default: [],
    },
    results: {
      type: [String],
      default: [],
    },
    category: {
      type: String,
      required: true,
      enum: ['Full Stack', 'Frontend', 'Backend', 'AI/ML', 'Open Source'],
      index: true,
    },
    techStack: {
      type: [String],
      default: [],
    },
    thumbnailUrl: {
      type: String,
      trim: true,
      default: '/images/projects/project-pulse.svg',
    },
    screenshots: {
      type: [screenshotSchema],
      default: [],
    },
    githubUrl: {
      type: String,
      trim: true,
      default: '',
    },
    liveUrl: {
      type: String,
      trim: true,
      default: '',
    },
    apiUrl: {
      type: String,
      trim: true,
      default: '',
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    status: {
      type: String,
      enum: ['Completed', 'In Progress', 'Archived'],
      default: 'Completed',
    },
    year: {
      type: String,
      trim: true,
      default: '2026',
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

projectSchema.index({ featured: -1, order: 1, createdAt: -1 });

export const Project = mongoose.model('Project', projectSchema);
