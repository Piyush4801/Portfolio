import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
      maxlength: 60,
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Frontend',
        'Backend',
        'Database',
        'Programming Languages',
        'Developer Tools',
      ],
      index: true,
    },
    iconKey: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      default: 'code',
    },
    description: {
      type: String,
      trim: true,
      maxlength: 140,
      default: '',
    },
    featured: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

skillSchema.index({ category: 1, order: 1, name: 1 });

export const Skill = mongoose.model('Skill', skillSchema);
