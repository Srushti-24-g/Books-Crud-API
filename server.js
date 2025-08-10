// server.js
// Alternate version of Task 3 Books API

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// ====== In-Memory Data ======
let books = [
  { id: 1, title: 'Harry Potter', author: 'J.K. Rowling' },
  { id: 2, title: 'Atomic Habits', author: 'James Clear' }
];
let nextId = 3;

// ====== Router Setup ======
const router = express.Router();

// Middleware to check if book exists
router.param('id', (req, res, next, id) => {
  const bookId = parseInt(id, 10);
  const book = books.find(b => b.id === bookId);
  if (!book) {
    return res.status(404).json({ success: false, message: `Book with ID ${id} not found` });
  }
  req.book = book; // attach to request object
  req.bookId = bookId;
  next();
});

// GET all books
router.get('/', (req, res) => {
  res.json({ success: true, count: books.length, data: books });
});

// GET single book
router.get('/:id', (req, res) => {
  res.json({ success: true, data: req.book });
});

// POST create book
router.post('/', (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ success: false, message: 'Title and Author are required' });
  }
  const newBook = { id: nextId++, title, author };
  books.push(newBook);
  res.status(201).json({ success: true, data: newBook });
});

// PUT update book
router.put('/:id', (req, res) => {
  const { title, author } = req.body;
  if (!title && !author) {
    return res.status(400).json({ success: false, message: 'Provide title or author to update' });
  }
  if (title) req.book.title = title;
  if (author) req.book.author = author;
  res.json({ success: true, data: req.book });
});

// DELETE book
router.delete('/:id', (req, res) => {
  books = books.filter(b => b.id !== req.bookId);
  res.json({ success: true, message: `Book with ID ${req.bookId} deleted` });
});

// ====== Mount Router ======
app.use('/books', router);

// Root Route
app.get('/', (req, res) => {
  res.send('Welcome to the Alternate Books API! Use /books for CRUD operations.');
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
