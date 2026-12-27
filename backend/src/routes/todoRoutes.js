import { Router } from 'express';
import {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
  toggleTodo,
  deleteTodo,
  clearCompletedTodos,
} from '../controllers/todoController.js';

const router = Router();

// Static routes before /:id
router.delete('/completed', clearCompletedTodos);

router.route('/').get(getTodos).post(createTodo);
router.route('/:id').get(getTodoById).put(updateTodo).delete(deleteTodo);
router.patch('/:id/toggle', toggleTodo);

export default router;
