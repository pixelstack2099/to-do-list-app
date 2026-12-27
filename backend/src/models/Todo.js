import mongoose from 'mongoose';

export const PRIORITIES = ['low', 'medium', 'high'];
export const CATEGORIES = ['Personal', 'Work', 'Study', 'Errands', 'Health', 'Other'];

const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Task title is required'],
      trim: true,
      maxlength: [140, 'Task title cannot exceed 140 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [400, 'Description cannot exceed 400 characters'],
      default: '',
    },
    completed: {
      type: Boolean,
      default: false,
    },
    priority: {
      type: String,
      enum: {
        values: PRIORITIES,
        message: 'Priority must be low, medium, or high',
      },
      default: 'medium',
    },
    category: {
      type: String,
      enum: {
        values: CATEGORIES,
        message: 'Invalid category selected',
      },
      default: 'Personal',
    },
    dueDate: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

todoSchema.index({ completed: 1, createdAt: -1 });
todoSchema.index({ priority: 1, dueDate: 1 });

const Todo = mongoose.model('Todo', todoSchema);

export default Todo;
