import { Router } from 'express';
import { body } from 'express-validator';
import {
  getCertifications,
  getContributions,
  getEducation,
  getExperience,
  getHealth,
  getProfile,
  getProjectBySlug,
  getProjects,
  getSettings,
  getSkills,
  submitContact,
} from '../controllers/publicController.js';
import { contactLimiter } from '../middleware/rateLimitMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';

const router = Router();

router.get('/health', getHealth);
router.get('/profile', getProfile);
router.get('/projects', getProjects);
router.get('/projects/:slug', getProjectBySlug);
router.get('/skills', getSkills);
router.get('/experience', getExperience);
router.get('/education', getEducation);
router.get('/contributions', getContributions);
router.get('/certifications', getCertifications);
router.get('/settings', getSettings);

router.post(
  '/contact',
  contactLimiter,
  [
    body('name')
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage('Name must be between 2 and 100 characters.'),
    body('email').trim().isEmail().withMessage('Please enter a valid email address.').normalizeEmail(),
    body('subject')
      .trim()
      .isLength({ min: 3, max: 160 })
      .withMessage('Subject must be between 3 and 160 characters.'),
    body('message')
      .trim()
      .isLength({ min: 10, max: 4000 })
      .withMessage('Message must be between 10 and 4000 characters.'),
  ],
  validateRequest,
  submitContact
);

export default router;
