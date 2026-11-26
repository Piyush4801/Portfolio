import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'primary',
      unique: true,
      immutable: true,
    },
    siteTitle: {
      type: String,
      default: 'Alex Mercer — Full Stack Software Engineer',
      trim: true,
      maxlength: 120,
    },
    siteDescription: {
      type: String,
      default:
        'Full Stack Software Engineer & Open Source Contributor crafting resilient distributed systems and refined web interfaces.',
      trim: true,
      maxlength: 300,
    },
    siteUrl: {
      type: String,
      default: 'https://portfolio.example.com',
      trim: true,
    },
    githubUsername: {
      type: String,
      default: '',
      trim: true,
      maxlength: 60,
    },
    socialLinks: {
      github: { type: String, trim: true, default: 'https://github.com/' },
      linkedin: { type: String, trim: true, default: 'https://linkedin.com/in/' },
      x: { type: String, trim: true, default: '' },
      website: { type: String, trim: true, default: '' },
      email: { type: String, trim: true, default: 'hello@example.com' },
    },
    features: {
      showOpenSource: { type: Boolean, default: true },
      showGitHubLiveSync: { type: Boolean, default: true },
      allowContactForm: { type: Boolean, default: true },
      showPlaceholderBanner: { type: Boolean, default: true },
    },
    footerNote: {
      type: String,
      default: 'Engineered with precision using the MERN stack.',
      trim: true,
      maxlength: 160,
    },
  },
  {
    timestamps: true,
  }
);

export const Settings = mongoose.model('Settings', settingsSchema);
