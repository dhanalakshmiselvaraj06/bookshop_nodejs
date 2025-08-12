const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
const port = 3000;

app.use(express.json());

// Secret key for JWT signing (in prod, use env vars)
const JWT_SECRET = 'your_jwt_secret_key';

const data = {
  books: [
    { isbn: "1234567890", title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling" },
    { isbn: "0987654321", title: "The Hobbit", author: "J.R.R. Tolkien" }
  ],
  reviews: [
    { isbn: "1234567890", review: "Amazing read!" }
  ],
};

const users = []; // { username, password } — store passwords hashed in real apps

// Middleware to verify JWT token for protected routes
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token required' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
}

// Get books with optional filters
app.get('/books', (req, res) => {
  const { isbn, author, title } = req.query;
  let result = data.books;

  if (isbn) result = result.filter(book => book.isbn === isbn);
  if (author) result = result.filter(book => book.author === author);
  if (title) result = result.filter(book => book.title.toLowerCase().includes(title.toLowerCase()));

  res.json(result);
});

// **NEW: Get book by ISBN route**
app.get('/books/isbn/:isbn', (req, res) => {
  const book = data.books.find(b => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json(book);
});

// Get book review by ISBN
app.get('/reviews/:isbn', (req, res) => {
  const review = data.reviews.find(r => r.isbn === req.params.isbn);
  if (review) res.json(review);
  else res.status(404).json({ error: 'Review not found' });
});

// Register user
app.post('/register', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Username and password required' });

  if (users.find(u => u.username === username)) {
    return res.status(409).json({ error: 'User already exists' });
  }
  users.push({ username, password });
  res.json({ message: 'User registered successfully' });
});

// Login user
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(404).json({ error: 'Invalid username or password' });

  // Generate JWT token
  const token = jwt.sign({ username: user.username }, JWT_SECRET, { expiresIn: '1h' });
  res.json({ message: 'Login successful', token }); // <-- token added here
});

// Add or modify review (protected route)
app.put('/reviews/:isbn', authenticateToken, (req, res) => {
  const { isbn } = req.params;
  const { review } = req.body;

  if (!review) return res.status(400).json({ error: 'Review content required' });

  const existingReviewIndex = data.reviews.findIndex(r => r.isbn === isbn);
  if (existingReviewIndex !== -1) {
    data.reviews[existingReviewIndex].review = review;
    return res.json({ message: 'Review updated' });
  }

  data.reviews.push({ isbn, review });
  res.json({ message: 'Review added' });
});

// Delete review (protected route)
app.delete('/reviews/:isbn', authenticateToken, (req, res) => {
  const { isbn } = req.params;
  const index = data.reviews.findIndex(r => r.isbn === isbn);

  if (index === -1) return res.status(404).json({ error: 'Review not found' });

  data.reviews.splice(index, 1);
  res.json({ message: 'Review deleted' });
});

app.listen(port, () => {
  console.log(`Bookshop API listening at http://localhost:${port}`);
});
