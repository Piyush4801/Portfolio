import mongoose from 'mongoose';

const statItemSchema = new mongoose.Schema(
  {
    value: { type: Number, default: 0, min: 0 },
    suffix: { type: String, default: '+', trim: true, maxlength: 8 },
    label: { type: String, required: true, trim: true, maxlength: 80 },
    isPlaceholder: { type: Boolean, default: true },
  },
  { _id: false }
);

const profileSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'primary',
      unique: true,
      immutable: true,
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: 100,
    },
    initials: {
      type: String,
      required: true,
      trim: true,
      maxlength: 6,
    },
    tagline: {
      type: String,
      trim: true,
      maxlength: 140,
    },
    headline: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    intro: {
      type: String,
      required: true,
      trim: true,
      maxlength: 600,
    },
    roles: {
      type: [String],
      default: [
        'Full Stack Developer',
        'Software Engineer',
        'Open Source Contributor',
        'Problem Solver',
      ],
    },
    availabilityStatus: {
      type: String,
      enum: ['available', 'open_to_opportunities', 'busy', 'unavailable'],
      default: 'available',
    },
    availabilityText: {
      type: String,
      default: 'Available for full-time roles & impactful engineering',
      trim: true,
      maxlength: 120,
    },
    location: {
      type: String,
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Invalid email address'],
    },
    avatarUrl: {
      type: String,
      trim: true,
      default: '/images/avatar-placeholder.svg',
    },
    resumeUrl: {
      type: String,
      trim: true,
      default: '/resume-placeholder.txt',
    },
    about: {
      summary: { type: String, trim: true, maxlength: 1200 },
      journey: { type: String, trim: true, maxlength: 1600 },
      educationSummary: { type: String, trim: true, maxlength: 600 },
      interests: { type: [String], default: [] },
      careerObjectives: { type: String, trim: true, maxlength: 800 },
      currentActivities: { type: [String], default: [] },
    },
    stats: {
      projectsCompleted: {
        type: statItemSchema,
        default: () => ({
          value: 0,
          suffix: '',
          label: 'Projects Completed (Editable Placeholder)',
          isPlaceholder: true,
        }),
      },
      openSourceContributions: {
        type: statItemSchema,
        default: () => ({
          value: 0,
          suffix: '',
          label: 'Open Source Contributions (Editable Placeholder)',
          isPlaceholder: true,
        }),
      },
      technologiesLearned: {
        type: statItemSchema,
        default: () => ({
          value: 0,
          suffix: '',
          label: 'Technologies Learned (Editable Placeholder)',
          isPlaceholder: true,
        }),
      },
      hackathonsParticipated: {
        type: statItemSchema,
        default: () => ({
          value: 0,
          suffix: '',
          label: 'Hackathons Participated (Editable Placeholder)',
          isPlaceholder: true,
        }),
      },
    },
    isPlaceholderNotice: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Profile = mongoose.model('Profile', profileSchema);
