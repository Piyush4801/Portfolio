import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const parseOrigins = (value) => {
  if (!value) return ['http://localhost:5173', 'http://127.0.0.1:5173'];
  return value
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);
};

const isRender =
  process.env.RENDER === 'true' || Boolean(process.env.RENDER_EXTERNAL_URL);
const isProduction = process.env.NODE_ENV === 'production' || isRender;
const rawMongoUri = (process.env.MONGODB_URI || '').trim();

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction,
  port: Number(process.env.PORT) || 5001,
  mongodbUri:
    rawMongoUri || (isProduction ? '' : 'mongodb://127.0.0.1:27017/developer_portfolio'),
  jwtSecret: (process.env.JWT_SECRET || '').trim(),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  cookieName: process.env.COOKIE_NAME || 'portfolio_admin_token',
  clientOrigins: parseOrigins(process.env.CLIENT_URL),
  githubUsername: process.env.GITHUB_USERNAME || '',
  githubToken: process.env.GITHUB_TOKEN || '',
};

export const assertRequiredEnv = () => {
  if (env.isProduction) {
    if (!env.mongodbUri) {
      throw new Error(
        'MONGODB_URI environment variable is required in production. Add your MongoDB Atlas URI in Render Environment Variables.'
      );
    }
    if (/127\.0\.0\.1|localhost/i.test(env.mongodbUri)) {
      throw new Error(
        'MONGODB_URI must point to MongoDB Atlas (not 127.0.0.1 or localhost) in production.'
      );
    }
    if (!env.jwtSecret) {
      throw new Error('JWT_SECRET environment variable is required in production.');
    }
  } else if (!env.jwtSecret) {
    console.warn(
      '[env] Warning: JWT_SECRET is not set. Using an ephemeral runtime key for development only.'
    );
  }
};
