# Quotes Project

A small full‑stack project that serves and displays random quotes. The backend is a Flask API that fetches and stores quotes in a MySQL database; the frontend is a lightweight static site that shows a random quote and provides an admin modal to add quotes.

---

## Features ✅

- REST API to fetch a random quote and add new quotes
- Simple, responsive frontend UI to display quotes
- Admin modal to add new quotes via POST requests
- CORS enabled on the backend for easy local development

---

## Tech Stack 🔧

- Backend: Python, Flask, mysql-connector-python
- Frontend: HTML, CSS, vanilla JavaScript
- Database: MySQL

---

## Project Structure

```
backend/
  ├─ app.py             # Flask server (API endpoints)
  └─ requirements.txt   # Python dependencies
frontend/
  ├─ index.html         # Public page (shows random quote and a modal to add quotes)
  ├─ script.js          # Frontend logic for public page
  ├─ admin.js           # Frontend logic for admin modal
  └─ styles.css         # Styling
```

---

## API Reference 📚

- GET /api/quote
  - Returns a random quote as JSON: `{ "text": "...", "author": "..." }`

- POST /api/quotes
  - Accepts JSON: `{ "quote": "Quote text", "author": "Optional author" }`
  - Returns a JSON message and appropriate HTTP status codes (201 on success).

---

## Setup & Run (Local) — Backend 🔁

> Note: The backend currently uses MySQL credentials hard-coded in `backend/app.py`. For development, create the DB using the example SQL below, or replace the credentials with environment variables for better security.

1. (Optional) Create and activate a virtual environment:

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Linux / macOS
# on Windows: venv\Scripts\activate
```

2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Create the MySQL database and table (example):

```sql
CREATE DATABASE quotes_db;
USE quotes_db;

CREATE TABLE quotes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  text TEXT NOT NULL,
  author VARCHAR(255) DEFAULT NULL
);
```

4. Start the Flask app:

```bash
python app.py
```

The backend runs by default on http://127.0.0.1:5000

---

## Run — Frontend 🌐

You can open the static files directly in the browser, or serve them with a simple HTTP server (recommended):

```bash
cd frontend
# Quick static server (Python 3):
python -m http.server 8000
# or use VS Code Live Server or other dev server
```

Then open `http://127.0.0.1:8000/index.html` for the public page and `admin.html` for the admin form.

---

## Example curl requests

- Fetch a random quote:

```bash
curl http://127.0.0.1:5000/api/quote
```

- Add a quote:

```bash
curl -X POST http://127.0.0.1:5000/api/quotes \
  -H "Content-Type: application/json" \
  -d '{"quote":"Life is what happens...","author":"John Doe"}'
```

---

## Security & Improvements 💡

- Move DB credentials out of source code and use environment variables or a config file.
- Add input validation and rate limiting to the API.
- Add tests and CI configuration.
- Add pagination or admin authentication for management of quotes.

---

## Contributing

Contributions are welcome — feel free to open issues or PRs. Please document changes and include tests for backend logic when possible.

---

## License

This project is released under the MIT License. Feel free to use it and modify it as needed.

---
