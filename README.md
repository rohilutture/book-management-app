# 📚 Book Management App

A full-stack Book Management System built with **React**, **FastAPI**, and **MySQL**.
Users can register, login, and perform full CRUD operations on books.
All book routes are protected with session-based authentication using HTTP-only cookies.

---

## 🛠 Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React, Vite, React-Router-Dom, Axios |
| Backend   | FastAPI, SQLAlchemy, Uvicorn      |
| Database  | MySQL                             |
| Auth      | Session-based (HTTP-only cookies) |
| Password  | bcrypt hashing                    |

---

## 📁 Project Structure
```
book-management-app/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── crud.py
│   │   ├── database.py
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── schema.py
│   │   └── session_crud.py
│   ├── .env
│   └── requirements.txt
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── booksApi.js
    │   ├── components/
    │   │   └── Navbar.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── CreateBook.jsx
    │   │   ├── UpdateBook.jsx
    │   │   └── DeleteBook.jsx
    │   ├── app.jsx
    │   ├── main.jsx
    │   └── styles.css
    ├── index.html
    └── package.json
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/book-management-app.git
cd book-management-app
```

### 2. Backend Setup
```bash
cd backend
python -m venv .venv

# Mac/Linux
source .venv/bin/activate

# Windows
.venv\Scripts\activate

pip install -r requirements.txt
```

Create a `.env` file inside the `backend/` folder:
```
DATABASE_URL=mysql+pymysql://root:yourpassword@localhost:3306/book_db
```

Create the MySQL database:
```sql
CREATE DATABASE book_db;
```

Start the backend:
```bash
uvicorn app.main:app --reload
```
Backend runs at: `http://127.0.0.1:8000`
API docs at: `http://127.0.0.1:8000/docs`

---

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at: `http://localhost:5173`

---

## 🚀 Features

- 🔐 User registration and login with email + password
- 🍪 Session-based auth using HTTP-only cookies
- 📖 View all books (protected route)
- ➕ Add a new book
- ✏️ Update an existing book
- 🗑️ Delete a book
- 🔒 All book operations require login
- 🚫 Unauthenticated users see a "Login Required" message

---

## 📡 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /health | Health check | No |
| POST | /auth/register | Register new user | No |
| POST | /auth/login | Login | No |
| POST | /auth/logout | Logout | No |
| GET | /auth/me | Check session | Yes |
| POST | /books | Add a book | Yes |
| GET | /books | Get all books | Yes |
| GET | /books/{id} | Get book by ID | Yes |
| PUT | /books/{id} | Update book | Yes |
| DELETE | /books/{id} | Delete book | Yes |

---

## 👤 Author

**Rohil Utture**  
