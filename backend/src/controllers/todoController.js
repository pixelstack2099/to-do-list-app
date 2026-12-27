import mongoose from 'mongoose';
import Todo, { CATEGORIES, PRIORITIES } from '../models/Todo.js';

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const PRIORITY_RANK = { high: 1, medium: 2, low: 3 };

const computeStats = async () => {
  const startOfToday = new Date();
  startOfToday.setUTCHours(0, 0, 0, 0);

  const [total, completed, overdue, highPriority] = await Promise.all([
    Todo.countDocuments(),
    Todo.countDocuments({ completed: true }),
    Todo.countDocuments({ completed: false, dueDate: { $ne: null, $lt: startOfToday } }),
    Todo.countDocuments({ completed: false, priority: 'high' }),
  ]);

  return {
    total,
    completed,
    active: total - completed,
    overdue,
    highPriority,
  };
};

// @desc    Get todos with optional filters, search, sort & summary stats
// @route   GET /api/todos
export const getTodos = async (req, res, next) => {
  try {
    const { status = 'all', priority, category, search, sort = 'newest' } = req.query;
    const filter = {};

    if (status === 'active') filter.completed = false;
    else if (status === 'completed') filter.completed = true;

    if (priority && PRIORITIES.includes(priority)) {
      filter.priority = priority;
    }

    if (category && CATEGORIES.includes(category)) {
      filter.category = category;
    }

    if (search && search.trim()) {
      const safe = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [{ title: safe }, { description: safe }, { category: safe }];
    }

    let todos;
    if (sort === 'priority') {
      todos = await Todo.find(filter).sort({ completed: 1, createdAt: -1 }).lean();
      todos.sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        return (PRIORITY_RANK[a.priority] || 4) - (PRIORITY_RANK[b.priority] || 4);
      });
    } else if (sort === 'oldest') {
      todos = await Todo.find(filter).sort({ createdAt: 1 }).lean();
    } else if (sort === 'due_asc') {
      todos = await Todo.find(filter).sort({ completed: 1, dueDate: 1, createdAt: -1 }).lean();
    } else {
      todos = await Todo.find(filter).sort({ completed: 1, createdAt: -1 }).lean();
    }

    const stats = await computeStats();

    res.json({ data: todos, stats });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single todo by ID
// @route   GET /api/todos/:id
export const getTodoById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid task ID format' });
    }

    const todo = await Todo.findById(id).lean();
    if (!todo) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ data: todo });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new todo
// @route   POST /api/todos
export const createTodo = async (req, res, next) => {
  try {
    const { title, description, priority, category, dueDate } = req.body;

    const todo = await Todo.create({
      title,
      description: description || '',
      priority: priority || 'medium',
      category: category || 'Personal',
      dueDate: dueDate || null,
    });

    const stats = await computeStats();

    res.status(201).json({
      message: 'Task created',
      data: todo,
      stats,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a todo
// @route   PUT /api/todos/:id
export const updateTodo = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid task ID format' });
    }

    const { title, description, completed, priority, category, dueDate } = req.body;
    const updates = {};

    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;
    if (completed !== undefined) updates.completed = Boolean(completed);
    if (priority !== undefined) updates.priority = priority;
    if (category !== undefined) updates.category = category;
    if (dueDate !== undefined) updates.dueDate = dueDate || null;

    const todo = await Todo.findByIdAndUpdate(id, updates, {
      returnDocument: 'after',
      runValidators: true,
    });

    if (!todo) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const stats = await computeStats();

    res.json({
      message: 'Task updated',
      data: todo,
      stats,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle completion state of a todo
// @route   PATCH /api/todos/:id/toggle
export const toggleTodo = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid task ID format' });
    }

    const existing = await Todo.findById(id);
    if (!existing) {
      return res.status(404).json({ error: 'Task not found' });
    }

    existing.completed = !existing.completed;
    await existing.save();

    const stats = await computeStats();

    res.json({
      message: existing.completed ? 'Task marked complete' : 'Task reopened',
      data: existing,
      stats,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete all completed todos
// @route   DELETE /api/todos/completed
export const clearCompletedTodos = async (_req, res, next) => {
  try {
    const result = await Todo.deleteMany({ completed: true });
    const stats = await computeStats();

    res.json({
      message: `Cleared ${result.deletedCount} completed ${
        result.deletedCount === 1 ? 'task' : 'tasks'
      }`,
      deletedCount: result.deletedCount,
      stats,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a single todo
// @route   DELETE /api/todos/:id
export const deleteTodo = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid task ID format' });
    }

    const todo = await Todo.findByIdAndDelete(id);
    if (!todo) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const stats = await computeStats();

    res.json({
      message: 'Task deleted',
      data: todo,
      stats,
    });
  } catch (error) {
    next(error);
  }
};
