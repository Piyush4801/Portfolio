import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * Generates standardized REST CRUD handlers for Mongoose models.
 */
export const createCrudController = (Model, { defaultSort = { order: 1, createdAt: -1 }, resourceName = 'Record' } = {}) => ({
  list: asyncHandler(async (_req, res) => {
    const items = await Model.find().sort(defaultSort).lean();
    res.json({ success: true, count: items.length, data: items });
  }),

  getById: asyncHandler(async (req, res) => {
    const item = await Model.findById(req.params.id).lean();
    if (!item) {
      throw new AppError(`${resourceName} not found`, 404);
    }
    res.json({ success: true, data: item });
  }),

  create: asyncHandler(async (req, res) => {
    const item = await Model.create(req.body);
    res.status(201).json({
      success: true,
      message: `${resourceName} created successfully`,
      data: item,
    });
  }),

  update: asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      throw new AppError(`${resourceName} not found`, 404);
    }
    res.json({
      success: true,
      message: `${resourceName} updated successfully`,
      data: item,
    });
  }),

  remove: asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) {
      throw new AppError(`${resourceName} not found`, 404);
    }
    res.json({
      success: true,
      message: `${resourceName} deleted successfully`,
    });
  }),
});
