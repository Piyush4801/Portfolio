import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Admin } from '../models/Admin.js';

const createAdmin = async () => {
  const name = (process.env.ADMIN_NAME || 'Portfolio Owner').trim();
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';

  if (!email || !password) {
    console.error(
      '[create-admin] ADMIN_EMAIL and ADMIN_PASSWORD must be set in server/.env before running create-admin.'
    );
    process.exit(1);
  }

  if (password.length < 10) {
    console.error('[create-admin] ADMIN_PASSWORD must be at least 10 characters long.');
    process.exit(1);
  }

  await connectDB();

  const existing = await Admin.findOne({ email });
  if (existing) {
    existing.name = name;
    existing.password = password;
    existing.isActive = true;
    await existing.save();
    console.log(`[create-admin] Updated admin credentials for ${email}`);
  } else {
    await Admin.create({ name, email, password });
    console.log(`[create-admin] Created admin account for ${email}`);
  }

  await mongoose.disconnect();
};

createAdmin().catch(async (err) => {
  console.error('[create-admin] Failed:', err.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
