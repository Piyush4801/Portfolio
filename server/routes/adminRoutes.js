import { Router } from 'express';
import {
  certificationCrud,
  contributionCrud,
  deleteMessage,
  educationCrud,
  experienceCrud,
  getDashboardOverview,
  listMessages,
  projectCrud,
  skillCrud,
  updateMessageStatus,
  updateProfile,
  updateSettings,
} from '../controllers/adminController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protectAdmin);

router.get('/overview', getDashboardOverview);
router.put('/profile', updateProfile);
router.put('/settings', updateSettings);

router.get('/messages', listMessages);
router.patch('/messages/:id', updateMessageStatus);
router.delete('/messages/:id', deleteMessage);

const mountCrud = (path, controller) => {
  router.route(path).get(controller.list).post(controller.create);
  router
    .route(`${path}/:id`)
    .get(controller.getById)
    .put(controller.update)
    .delete(controller.remove);
};

mountCrud('/projects', projectCrud);
mountCrud('/skills', skillCrud);
mountCrud('/experience', experienceCrud);
mountCrud('/education', educationCrud);
mountCrud('/contributions', contributionCrud);
mountCrud('/certifications', certificationCrud);

export default router;
