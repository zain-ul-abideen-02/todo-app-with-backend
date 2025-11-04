// controllers/todoController.js
const Todo = require('../models/Todo');

// GET /api/todos  -> get all todos
exports.getTodos = async (req, res, next) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    next(err);
  }
};

// GET /api/todos/:id  -> get single todo
exports.getTodoById = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    res.json(todo);
  } catch (err) {
    next(err);
  }
};

// POST /api/todos  -> create todo
exports.createTodo = async (req, res, next) => {
  try {
    const { title, completed } = req.body;
    if (!title) return res.status(400).json({ message: 'Title is required' });

    const newTodo = new Todo({ title, completed: !!completed });
    const saved = await newTodo.save();
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
};

// PUT /api/todos/:id  -> update todo
exports.updateTodo = async (req, res, next) => {
  try {
    const { title, completed } = req.body;
    const updated = await Todo.findByIdAndUpdate(
      req.params.id,
      { title, completed },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Todo not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/todos/:id  -> delete todo
exports.deleteTodo = async (req, res, next) => {
  try {
    const removed = await Todo.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ message: 'Todo not found' });
    res.json({ message: 'Todo deleted' });
  } catch (err) {
    next(err);
  }
};
