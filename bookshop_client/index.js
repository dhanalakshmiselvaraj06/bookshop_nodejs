const axios = require('axios');

// Change this baseURL to your actual bookshop API URL
const api = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 5000,
});

// -------- TASK 1 --------
// Get all books (async/await)
async function getAllBooks() {
  try {
    const res = await api.get('/books');
    return res.data;
  } catch (e) {
    if (e.response) {
      console.error('Server responded with status:', e.response.status);
      console.error('Response data:', e.response.data);
    } else if (e.request) {
      console.error('No response received:', e.request);
    } else {
      console.error('Error', e.message);
    }
    throw new Error('Failed to fetch all books: ' + e.message);
  }
}

// -------- TASK 2 --------
// Get book by ISBN (async/await) - using new route
async function getBookByISBN(isbn) {
  try {
    const res = await api.get(`/books/isbn/${isbn}`); // updated to match server route
    return res.data;
  } catch (e) {
    throw new Error(`Failed to fetch book by ISBN ${isbn}: ${e.message}`);
  }
}

// -------- TASK 3 --------
// Get books by author (async/await)
async function getBooksByAuthor(author) {
  try {
    const res = await api.get('/books', { params: { author } });
    return res.data;
  } catch (e) {
    throw new Error(`Failed to fetch books by author ${author}: ${e.message}`);
  }
}

// -------- TASK 4 --------
// Get books by title (async/await)
async function getBooksByTitle(title) {
  try {
    const res = await api.get('/books', { params: { title } });
    return res.data;
  } catch (e) {
    throw new Error(`Failed to fetch books by title ${title}: ${e.message}`);
  }
}

// -------- TASK 5 --------
// Get book review by ISBN (async/await)
async function getBookReview(isbn) {
  try {
    const res = await api.get(`/reviews/${isbn}`);
    return res.data;
  } catch (e) {
    throw new Error(`Failed to fetch review for book ${isbn}: ${e.message}`);
  }
}

// -------- TASK 6 --------
// Register new user (async/await)
async function registerUser(username, password) {
  try {
    const res = await api.post('/register', { username, password });
    return res.data;
  } catch (e) {
    throw new Error('Failed to register user: ' + e.message);
  }
}

// -------- TASK 7 --------
// Login user (async/await)
async function loginUser(username, password) {
  try {
    const res = await api.post('/login', { username, password });
    return res.data; // Expect token here
  } catch (e) {
    throw new Error('Failed to login: ' + e.message);
  }
}

// -------- TASK 8 --------
// Add/Modify book review (async/await) — token required
async function addOrModifyReview(isbn, review, token) {
  try {
    const res = await api.put(
      `/reviews/${isbn}`,
      { review },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return res.data;
  } catch (e) {
    throw new Error('Failed to add/modify review: ' + e.message);
  }
}

// -------- TASK 9 --------
// Delete review (async/await) — token required
async function deleteReview(isbn, token) {
  try {
    const res = await api.delete(`/reviews/${isbn}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (e) {
    throw new Error('Failed to delete review: ' + e.message);
  }
}

// -------- TASK 10 --------
// Get all books - Using async callback function
function getAllBooksCallback(callback) {
  api.get('/books')
    .then(res => callback(null, res.data))
    .catch(err => callback(err));
}

// -------- TASK 11 --------
// Get book by ISBN - Using Promises
function getBookByISBNPromise(isbn) {
  return api.get(`/books/isbn/${isbn}`).then(res => res.data);
}

// -------- TASK 12 --------
// Get books by author - Using Promises
function getBooksByAuthorPromise(author) {
  return api.get('/books', { params: { author } }).then(res => res.data);
}

// -------- TASK 13 --------
// Get books by title - Using Promises
function getBooksByTitlePromise(title) {
  return api.get('/books', { params: { title } }).then(res => res.data);
}

// -------- DEMO RUN --------
async function demo() {
  try {
    // TASK 1 - Async/Await get all books
    const books = await getAllBooks();
    console.log('TASK 1 - All Books:', books);

    // TASK 2 - Get book by ISBN
    const isbn = '1234567890'; // Replace with a valid ISBN from your server
    const book = await getBookByISBN(isbn);
    console.log(`TASK 2 - Book by ISBN ${isbn}:`, book);

    // TASK 10 - Get all books callback style
    console.log('TASK 10 - All Books Callback:');
    getAllBooksCallback((err, books) => {
      if (err) {
        console.error('Error fetching books (callback):', err.message);
      } else {
        console.log(books);
      }
    });

    // You can add more test calls here if you want

  } catch (err) {
    console.error('Demo error:', err.message);
  }
}

demo();
