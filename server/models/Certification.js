import mongoose from 'mongoose';

const certificationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Certification title is required'],
      trim: true,
      maxlength: 140,
    },
    issuer: {
      type: String,
      required: [true, 'Issuer is required'],
      trim: true,
      maxlength: 120,
    },
    issueDate: {
      type: String,
      required: [true, 'Issue date is required'],
      trim: true,
      maxlength: 40,
    },
    expiryDate: {
      type: String,
      trim: true,
      maxlength: 40,
      default: '',
    },
    credentialId: {
      type: String,
      trim: true,
      maxlength: 80,
      default: '',
    },
    credentialUrl: {
      type: String,
      trim: true,
      default: '',
    },
    description: {
      type: String,
      trim: true,
      maxlength: 600,
      default: '',
    },
    skills: {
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

certificationSchema.index({ order: 1, createdAt: -1 });

export const Certification = mongoose.model('Certification', certificationSchema);
