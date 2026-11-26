import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

const runtimeFallbackSecret = crypto.randomBytes(48).toString('hex');

const getSecret = () => env.jwtSecret || runtimeFallbackSecret;

export const signAdminToken = (adminId) =>
  jwt.sign({ sub: adminId.toString(), role: 'admin' }, getSecret(), {
    expiresIn: env.jwtExpiresIn,
  });

export const verifyAdminToken = (token) => jwt.verify(token, getSecret());

export const getAuthCookieOptions = () => ({
  httpOnly: true,
  secure: env.isProduction,
  sameSite: env.isProduction ? 'none' : 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/',
});
