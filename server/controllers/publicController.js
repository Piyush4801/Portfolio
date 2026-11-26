import crypto from 'crypto';
import mongoose from 'mongoose';
import { Profile } from '../models/Profile.js';
import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Experience } from '../models/Experience.js';
import { Education } from '../models/Education.js';
import { Contribution } from '../models/Contribution.js';
import { Certification } from '../models/Certification.js';
import { Settings } from '../models/Settings.js';
import { ContactMessage } from '../models/ContactMessage.js';
import { getGitHubSummary } from '../services/githubService.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getHealth = asyncHandler(async (_req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 503).json({
    success: dbReady,
    status: dbReady ? 'healthy' : 'degraded',
    database: dbReady ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

export const getProfile = asyncHandler(async (_req, res) => {
  const profile = await Profile.findOne({ singletonKey: 'primary' }).lean();
  res.json({ success: true, data: profile });
});

export const getProjects = asyncHandler(async (req, res) => {
  const { category, featured, search } = req.query;
  const filter = {};

  if (category && category !== 'All') {
    filter.category = category;
  }
  if (featured === 'true') {
    filter.featured = true;
  }
  if (search && typeof search === 'string') {
    const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [
      { title: { $regex: escaped, $options: 'i' } },
      { shortDescription: { $regex: escaped, $options: 'i' } },
      { techStack: { $regex: escaped, $options: 'i' } },
    ];
  }

  const projects = await Project.find(filter)
    .sort({ featured: -1, order: 1, createdAt: -1 })
    .lean();

  res.json({ success: true, count: projects.length, data: projects });
});

export const getProjectBySlug = asyncHandler(async (req, res) => {
  const project = await Project.findOne({ slug: req.params.slug.toLowerCase() }).lean();
  if (!project) {
    throw new AppError('Project not found.', 404);
  }
  res.json({ success: true, data: project });
});

export const getSkills = asyncHandler(async (req, res) => {
  const { category } = req.query;
  const filter = category && category !== 'All' ? { category } : {};
  const skills = await Skill.find(filter).sort({ category: 1, order: 1, name: 1 }).lean();
  res.json({ success: true, count: skills.length, data: skills });
});

export const getExperience = asyncHandler(async (_req, res) => {
  const items = await Experience.find().sort({ order: 1, startDate: -1, createdAt: -1 }).lean();
  res.json({ success: true, count: items.length, data: items });
});

export const getEducation = asyncHandler(async (_req, res) => {
  const items = await Education.find().sort({ order: 1, createdAt: -1 }).lean();
  res.json({ success: true, count: items.length, data: items });
});

export const getContributions = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const filter = status && status !== 'All' ? { status } : {};

  const [curated, github] = await Promise.all([
    Contribution.find(filter).sort({ order: 1, contributedAt: -1 }).lean(),
    getGitHubSummary(),
  ]);

  res.json({
    success: true,
    data: {
      curated,
      github,
    },
  });
});

export const getCertifications = asyncHandler(async (_req, res) => {
  const items = await Certification.find().sort({ order: 1, createdAt: -1 }).lean();
  res.json({ success: true, count: items.length, data: items });
});

export const getSettings = asyncHandler(async (_req, res) => {
  const settings = await Settings.findOne({ singletonKey: 'primary' }).lean();
  res.json({ success: true, data: settings });
});

export const submitContact = asyncHandler(async (req, res) => {
  const settings = await Settings.findOne({ singletonKey: 'primary' }).lean();
  if (settings?.features?.allowContactForm === false) {
    throw new AppError('The contact form is temporarily disabled.', 503);
  }

  const { name, email, subject, message, websiteTrap, formElapsedMs } = req.body;

  // Honeypot & fast-bot spam check
  if (websiteTrap && String(websiteTrap).trim().length > 0) {
    return res.status(201).json({
      success: true,
      message: 'Message received. Thank you for reaching out!',
    });
  }
  if (typeof formElapsedMs === 'number' && formElapsedMs < 800) {
    throw new AppError('Submission was too fast. Please review your message and try again.', 400);
  }

  const ipHash = req.ip
    ? crypto.createHash('sha256').update(req.ip).digest('hex').slice(0, 16)
    : '';

  const saved = await ContactMessage.create({
    name,
    email,
    subject,
    message,
    ipHash,
    userAgent: String(req.headers['user-agent'] || '').slice(0, 200),
  });

  return res.status(201).json({
    success: true,
    message: 'Your message has been delivered. Thank you for reaching out!',
    data: {
      id: saved._id,
      createdAt: saved.createdAt,
    },
  });
});
