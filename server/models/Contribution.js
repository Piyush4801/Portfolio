import mongoose from 'mongoose';

const contributionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Contribution title is required'],
      trim: true,
      maxlength: 180,
    },
    repoName: {
      type: String,
      required: [true, 'Repository name is required'],
      trim: true,
      maxlength: 120,
    },
    repoOwner: {
      type: String,
      required: [true, 'Repository owner is required'],
      trim: true,
      maxlength: 80,
    },
    repoUrl: {
      type: String,
      required: [true, 'Repository URL is required'],
      trim: true,
    },
    prNumber: {
      type: Number,
      default: null,
    },
    prUrl: {
      type: String,
      trim: true,
      default: '',
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: 800,
    },
    language: {
      type: String,
      trim: true,
      maxlength: 40,
      default: 'JavaScript',
    },
    status: {
      type: String,
      required: true,
      enum: ['Open', 'Merged', 'Closed', 'Draft'],
      default: 'Merged',
      index: true,
    },
    type: {
      type: String,
      enum: ['Pull Request', 'Issue', 'Repository', 'Package'],
      default: 'Pull Request',
    },
    stars: {
      type: Number,
      default: 0,
      min: 0,
    },
    additions: {
      type: Number,
      default: 0,
      min: 0,
    },
    deletions: {
      type: Number,
      default: 0,
      min: 0,
    },
    contributedAt: {
      type: Date,
      default: Date.now,
    },
    source: {
      type: String,
      enum: ['manual', 'github'],
      default: 'manual',
    },
    featured: {
      type: Boolean,
      default: true,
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

contributionSchema.index({ status: 1, order: 1, contributedAt: -1 });

export const Contribution = mongoose.model('Contribution', contributionSchema);
