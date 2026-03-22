import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import CreateBook from "./pages/CreateBook.jsx";
import UpdateBook from "./pages/UpdateBook.jsx";
import DeleteBook from "./pages/DeleteBook.jsx";

import {
  fetchBooks,
  createBook,
  updateBook,
  deleteBook,
  logout,
  me,
} from "./api/booksApi.js";

function RequireAuth({ auth, children }) {
  if (!auth.loggedIn) {
    return (
      <div className="card">
        <div className="card-header">
          <div className="page-title">Login Required</div>
        </div>
        <div className="card-body">
          <div className="notice">
            🔒 Please <a href="/login">login</a> to access this page.
          </div>
        </div>
      </div>
    );
  }
  return children;
}

export default function App() {
  const navigate = useNavigate();

  const [auth, setAuth] = useState({ loggedIn: false, userId: null, name: null });
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  // Check session on mount
  useEffect(() => {
    (async () => {
      try {
        const data = await me();
        setAuth({ loggedIn: true, userId: data.user_id, name: null });
      } catch {
        setAuth({ loggedIn: false, userId: null, name: null });
      }
    })();
  }, []);

  // Fetch books when logged in
  useEffect(() => {
    (async () => {
      if (!auth.loggedIn) {
        setBooks([]);
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const data = await fetchBooks();
        setBooks(data);
      } catch (e) {
        console.error("fetchBooks failed:", e);
      } finally {
        setLoading(false);
      }
    })();
  }, [auth.loggedIn]);

  async function onAdd(newBook) {
    const created = await createBook(newBook);
    setBooks((prev) => [...prev, created]);
    navigate("/");
  }

  async function onUpdate(id, updatedBook) {
    const updated = await updateBook(id, updatedBook);
    setBooks((prev) => prev.map((b) => (b.id === id ? updated : b)));
    navigate("/");
  }

  async function onDelete(id) {
    await deleteBook(id);
    setBooks((prev) => prev.filter((b) => b.id !== id));
    navigate("/");
  }

  async function handleLogout() {
    await logout();
    setAuth({ loggedIn: false, userId: null, name: null });
    navigate("/");
  }

  return (
    <div className="container">
      <Navbar auth={auth} onLogout={handleLogout} />

      <Routes>
        <Route path="/" element={<Home books={books} loading={loading} auth={auth} />} />
        <Route path="/login" element={<Login setAuth={setAuth} />} />
        <Route
          path="/create"
          element={
            <RequireAuth auth={auth}>
              <CreateBook onAdd={onAdd} />
            </RequireAuth>
          }
        />
        <Route
          path="/update/:id"
          element={
            <RequireAuth auth={auth}>
              <UpdateBook onUpdate={onUpdate} />
            </RequireAuth>
          }
        />
        <Route
          path="/delete/:id"
          element={
            <RequireAuth auth={auth}>
              <DeleteBook onDelete={onDelete} />
            </RequireAuth>
          }
        />
      </Routes>
    </div>
  );
}