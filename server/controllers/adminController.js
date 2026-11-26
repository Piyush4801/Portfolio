import { Profile } from '../models/Profile.js';
import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Experience } from '../models/Experience.js';
import { Education } from '../models/Education.js';
import { Contribution } from '../models/Contribution.js';
import { Certification } from '../models/Certification.js';
import { ContactMessage } from '../models/ContactMessage.js';
import { Settings } from '../models/Settings.js';
import { createCrudController } from '../services/crudService.js';
import { invalidateGitHubCache } from '../services/githubService.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const projectCrud = createCrudController(Project, {
  defaultSort: { featured: -1, order: 1, createdAt: -1 },
  resourceName: 'Project',
});

export const skillCrud = createCrudController(Skill, {
  defaultSort: { category: 1, order: 1, name: 1 },
  resourceName: 'Skill',
});

export const experienceCrud = createCrudController(Experience, {
  defaultSort: { order: 1, createdAt: -1 },
  resourceName: 'Experience',
});

export const educationCrud = createCrudController(Education, {
  defaultSort: { order: 1, createdAt: -1 },
  resourceName: 'Education',
});

export const contributionCrud = createCrudController(Contribution, {
  defaultSort: { order: 1, contributedAt: -1 },
  resourceName: 'Contribution',
});

export const certificationCrud = createCrudController(Certification, {
  defaultSort: { order: 1, createdAt: -1 },
  resourceName: 'Certification',
});

export const getDashboardOverview = asyncHandler(async (_req, res) => {
  const [
    projectsCount,
    featuredProjectsCount,
    skillsCount,
    experiencesCount,
    educationCount,
    contributionsCount,
    certificationsCount,
    unreadMessagesCount,
    totalMessagesCount,
    recentMessages,
    profile,
    settings,
  ] = await Promise.all([
    Project.countDocuments(),
    Project.countDocuments({ featured: true }),
    Skill.countDocuments(),
    Experience.countDocuments(),
    Education.countDocuments(),
    Contribution.countDocuments(),
    Certification.countDocuments(),
    ContactMessage.countDocuments({ status: 'unread' }),
    ContactMessage.countDocuments(),
    ContactMessage.find().sort({ createdAt: -1 }).limit(5).lean(),
    Profile.findOne({ singletonKey: 'primary' }).lean(),
    Settings.findOne({ singletonKey: 'primary' }).lean(),
  ]);

  res.json({
    success: true,
    data: {
      counts: {
        projects: projectsCount,
        featuredProjects: featuredProjectsCount,
        skills: skillsCount,
        experiences: experiencesCount,
        education: educationCount,
        contributions: contributionsCount,
        certifications: certificationsCount,
        unreadMessages: unreadMessagesCount,
        totalMessages: totalMessagesCount,
      },
      recentMessages,
      profile,
      settings,
    },
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  delete payload.singletonKey;

  const profile = await Profile.findOneAndUpdate(
    { singletonKey: 'primary' },
    { $set: payload },
    { new: true, upsert: true, runValidators: true }
  );

  res.json({
    success: true,
    message: 'Profile updated successfully.',
    data: profile,
  });
});

export const updateSettings = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  delete payload.singletonKey;

  const settings = await Settings.findOneAndUpdate(
    { singletonKey: 'primary' },
    { $set: payload },
    { new: true, upsert: true, runValidators: true }
  );

  invalidateGitHubCache();

  res.json({
    success: true,
    message: 'Settings updated successfully.',
    data: settings,
  });
});

export const listMessages = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const filter = status && status !== 'all' ? { status } : {};
  const messages = await ContactMessage.find(filter).sort({ createdAt: -1 }).lean();
  res.json({ success: true, count: messages.length, data: messages });
});

export const updateMessageStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!['unread', 'read', 'archived'].includes(status)) {
    throw new AppError('Invalid message status.', 400);
  }
  const message = await ContactMessage.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );
  if (!message) {
    throw new AppError('Message not found.', 404);
  }
  res.json({
    success: true,
    message: 'Message status updated.',
    data: message,
  });
});

export const deleteMessage = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!message) {
    throw new AppError('Message not found.', 404);
  }
  res.json({
    success: true,
    message: 'Message deleted.',
  });
});
