import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import Todo from './models/Todo.js';

const offsetDays = (days) => {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() + days);
  return d;
};

const sampleTodos = [
  {
    title: 'Finalize REST API documentation in README',
    description: 'List all endpoints, sample payloads, and environment variables cleanly.',
    completed: false,
    priority: 'high',
    category: 'Work',
    dueDate: offsetDays(0),
  },
  {
    title: 'Review Mongoose schema validation rules',
    description: 'Ensure enum constraints and error messages cover all edge cases.',
    completed: false,
    priority: 'medium',
    category: 'Study',
    dueDate: offsetDays(2),
  },
  {
    title: 'Buy weekly groceries and coffee beans',
    description: 'Oats, fresh vegetables, fruit, and medium-roast beans.',
    completed: false,
    priority: 'low',
    category: 'Errands',
    dueDate: offsetDays(1),
  },
  {
    title: 'Evening 30-minute walk',
    description: 'Step away from the screen before sunset.',
    completed: false,
    priority: 'medium',
    category: 'Health',
    dueDate: offsetDays(0),
  },
  {
    title: 'Practice React custom hooks and Axios interceptors',
    description: 'Build a reusable API client with centralized error formatting.',
    completed: false,
    priority: 'high',
    category: 'Study',
    dueDate: offsetDays(3),
  },
  {
    title: 'Organize project folders and clean old logs',
    description: 'Check .gitignore rules and remove unused temporary files.',
    completed: true,
    priority: 'low',
    category: 'Work',
    dueDate: offsetDays(-1),
  },
  {
    title: 'Back up important notes to cloud storage',
    description: 'Sync study notes and reference snippets.',
    completed: true,
    priority: 'medium',
    category: 'Personal',
    dueDate: offsetDays(-2),
  },
  {
    title: 'Drink 2L of water throughout the day',
    description: 'Keep a refillable bottle on the desk.',
    completed: false,
    priority: 'low',
    category: 'Health',
    dueDate: null,
  },
];

const seed = async () => {
  try {
    await connectDB();
    await Todo.deleteMany({});
    const inserted = await Todo.insertMany(sampleTodos);
    console.log(`Seeded ${inserted.length} sample tasks successfully.`);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seed();
