import { Admin } from '../models/Admin.js';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { verifyAdminToken } from '../utils/jwt.js';

export const protectAdmin = asyncHandler(async (req, _res, next) => {
  let token = req.cookies?.[env.cookieName];

  if (!token && req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    throw new AppError('Authentication required. Please sign in.', 401);
  }

  const decoded = verifyAdminToken(token);
  const admin = await Admin.findById(decoded.sub);

  if (!admin || !admin.isActive) {
    throw new AppError('Admin account is inactive or no longer exists.', 401);
  }

  req.admin = admin;
  next();
});
