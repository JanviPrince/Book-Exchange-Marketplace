import { useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { apiFetch } from "./api.js";
import Layout from "./components/Layout.jsx";
import RequestPanel from "./components/RequestPanel.jsx";
import Signup from "./pages/Signup.jsx";
import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";
import Landing from "./pages/Landing.jsx";
import AddBook from "./pages/AddBook.jsx";
import Listings from "./pages/Listings.jsx";
import Profile from "./pages/Profile.jsx";
import Requests from "./pages/Requests.jsx";
import Messages from "./pages/Messages.jsx";

const emptyRegister = { name: "", email: "", password: "" };
const emptyLogin = { email: "", password: "" };
const emptyBook = { title: "", author: "", price: "" };
const emptyRequest = { type: "purchase", offeredPrice: "", message: "" };
const emptyProfile = { name: "", bio: "", avatarUrl: "" };

export default function App() {
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [registerForm, setRegisterForm] = useState(emptyRegister);
  const [loginForm, setLoginForm] = useState(emptyLogin);
  const [bookForm, setBookForm] = useState(emptyBook);
  const [bookImage, setBookImage] = useState(null);
  const [bookPdf, setBookPdf] = useState(null);
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);
  const [booksLoading, setBooksLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState(null);
  const [requestForm, setRequestForm] = useState(emptyRequest);
  const [incoming, setIncoming] = useState([]);
  const [outgoing, setOutgoing] = useState([]);
  const [profile, setProfile] = useState(null);
  const [profileForm, setProfileForm] = useState(emptyProfile);
  const [myListings, setMyListings] = useState([]);
  const [messages, setMessages] = useState([]);
  const [messageTarget, setMessageTarget] = useState(null);
  const [messageText, setMessageText] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const isAuthed = useMemo(() => Boolean(token), [token]);

  async function loadBooks() {
    setBooksLoading(true);
    const query = search ? `?search=${encodeURIComponent(search)}` : "";
    try {
      const data = await apiFetch(`/api/books${query}`);
      setBooks(data);
    } finally {
      setBooksLoading(false);
    }
  }

  async function loadRequests() {
    if (!token) return;
    const [incomingData, outgoingData] = await Promise.all([
      apiFetch("/api/requests?scope=incoming", { token }),
      apiFetch("/api/requests?scope=outgoing", { token }),
    ]);
    setIncoming(incomingData);
    setOutgoing(outgoingData);
  }

  async function loadProfile() {
    if (!token) return;
    const data = await apiFetch("/api/users/me", { token });
    setProfile(data);
    setProfileForm({ name: data.name || "", bio: data.bio || "", avatarUrl: data.avatarUrl || "" });
  }

  async function loadMyListings(userId) {
    if (!userId) return;
    const data = await apiFetch(`/api/books?owner=${userId}`);
    setMyListings(data);
  }

  async function loadMessages() {
    if (!token) return;
    const data = await apiFetch("/api/messages", { token });
    setMessages(data);
  }

  useEffect(() => {
    loadBooks().catch((err) => setError(err.message));
  }, [search]);

  useEffect(() => {
    if (!token) return;
    loadRequests().catch(() => {});
    loadProfile().catch(() => {});
    loadMessages().catch(() => {});
  }, [token]);

  useEffect(() => {
    if (profile?._id) {
      loadMyListings(profile._id).catch(() => {});
    }
  }, [profile]);

  useEffect(() => {
    if (!error && !message) return undefined;
    const timer = setTimeout(() => {
      if (error) setError("");
      if (message) setMessage("");
    }, 3000);
    return () => clearTimeout(timer);
  }, [error, message]);

  function handleLogout() {
    localStorage.removeItem("token");
    setToken("");
    setProfile(null);
    setMyListings([]);
    setIncoming([]);
    setOutgoing([]);
  }

  async function handleRegister(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await apiFetch("/api/auth/register", { method: "POST", body: registerForm });
      setRegisterForm(emptyRegister);
      setMessage("Registered. Please log in.");
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      const data = await apiFetch("/api/auth/login", { method: "POST", body: loginForm });
      localStorage.setItem("token", data.token);
      setToken(data.token);
      setLoginForm(emptyLogin);
      setMessage("Logged in.");
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleAddBook(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      const form = new FormData();
      form.append("title", bookForm.title);
      form.append("author", bookForm.author);
      form.append("price", String(bookForm.price));
      if (bookImage) form.append("image", bookImage);
      if (bookPdf) form.append("pdf", bookPdf);

      await apiFetch("/api/books", { method: "POST", body: form, token });
      setBookForm(emptyBook);
      setBookImage(null);
      setBookPdf(null);
      await loadBooks();
      if (profile?._id) await loadMyListings(profile._id);
      setMessage("Book listed.");
      navigate("/listings");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleCreateRequest(e) {
    e.preventDefault();
    if (!selectedBook) return;
    setError("");
    setMessage("");
    try {
      const body = {
        bookId: selectedBook._id,
        type: requestForm.type,
        offeredPrice: requestForm.offeredPrice ? Number(requestForm.offeredPrice) : undefined,
        message: requestForm.message,
      };
      await apiFetch("/api/requests", { method: "POST", body, token });
      setRequestForm(emptyRequest);
      setSelectedBook(null);
      await loadRequests();
      setMessage("Request sent.");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDecision(id, status) {
    setError("");
    setMessage("");
    try {
      await apiFetch(`/api/requests/${id}/status`, { method: "PATCH", body: { status }, token });
      await loadRequests();
      await loadBooks();
      if (profile?._id) await loadMyListings(profile._id);
      setMessage(`Request ${status}.`);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteListing(bookId) {
    if (!bookId) return;
    const ok = window.confirm("Delete this listing? This cannot be undone.");
    if (!ok) return;
    setError("");
    setMessage("");
    try {
      await apiFetch(`/api/books/${bookId}`, { method: "DELETE", token });
      await loadBooks();
      if (profile?._id) await loadMyListings(profile._id);
      setMessage("Listing deleted.");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleUpdateProfile(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      const data = await apiFetch("/api/users/me", { method: "PATCH", body: profileForm, token });
      setProfile(data);
      setMessage("Profile updated.");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSendMessage(e) {
    e.preventDefault();
    if (!messageTarget || !messageText) return;
    setError("");
    setMessage("");
    try {
      await apiFetch("/api/messages", {
        method: "POST",
        token,
        body: {
          toUserId: messageTarget.toUserId,
          bookId: messageTarget.bookId,
          text: messageText,
        },
      });
      setMessageText("");
      setMessageTarget(null);
      await loadMessages();
      setMessage("Message sent.");
    } catch (err) {
      setError(err.message);
    }
  }

  function openRequest(book) {
    setSelectedBook(book);
  }

  function openMessage(book) {
    setMessageTarget({
      toUserId: book.owner._id,
      bookId: book._id,
      bookTitle: book.title,
      toName: book.owner?.name,
    });
    navigate("/messages");
  }

  return (
    <>
      {(error || message) && (
        <div
          className={`notice ${error ? "error" : "success"}`}
          onClick={() => {
            setError("");
            setMessage("");
          }}
          role="status"
          aria-live="polite"
        >
          {error || message}
        </div>
      )}

      <Routes>
        <Route
          path="/"
          element={
            isAuthed ? (
              <Layout
                isAuthed={isAuthed}
                onLogout={handleLogout}
                profile={profile}
                search={search}
                setSearch={setSearch}
              >
                <Home
                  books={books}
                  booksLoading={booksLoading}
                  search={search}
                  setSearch={setSearch}
                  isAuthed={isAuthed}
                  profile={profile}
                  onRequestOpen={openRequest}
                  onMessageOpen={openMessage}
                />
              </Layout>
            ) : (
              <Landing />
            )
          }
        />
        <Route
          path="/login"
          element={
            isAuthed ? (
              <Navigate to="/" />
            ) : (
              <Layout isAuthed={isAuthed} onLogout={handleLogout} showNav={false}>
                <Login
                  loginForm={loginForm}
                  setLoginForm={setLoginForm}
                  onLogin={handleLogin}
                />
              </Layout>
            )
          }
        />
        <Route
          path="/signup"
          element={
            isAuthed ? (
              <Navigate to="/" />
            ) : (
              <Layout isAuthed={isAuthed} onLogout={handleLogout} showNav={false}>
                <Signup
                  registerForm={registerForm}
                  setRegisterForm={setRegisterForm}
                  onRegister={handleRegister}
                />
              </Layout>
            )
          }
        />
        <Route path="/add" element={isAuthed ? (
          <Layout
            isAuthed={isAuthed}
            onLogout={handleLogout}
            profile={profile}
            search={search}
            setSearch={setSearch}
          >
            <AddBook
              bookForm={bookForm}
              setBookForm={setBookForm}
              bookImage={bookImage}
              setBookImage={setBookImage}
              bookPdf={bookPdf}
              setBookPdf={setBookPdf}
              onSubmit={handleAddBook}
            />
          </Layout>
        ) : (
          <Navigate to="/login" />
        )} />
        <Route path="/listings" element={isAuthed ? (
          <Layout
            isAuthed={isAuthed}
            onLogout={handleLogout}
            profile={profile}
            search={search}
            setSearch={setSearch}
          >
            <Listings
              myListings={myListings}
              profile={profile}
              onDelete={handleDeleteListing}
            />
          </Layout>
        ) : (
          <Navigate to="/login" />
        )} />
        <Route path="/profile" element={isAuthed ? (
          <Layout
            isAuthed={isAuthed}
            onLogout={handleLogout}
            profile={profile}
            search={search}
            setSearch={setSearch}
          >
            <Profile
              profile={profile}
              profileForm={profileForm}
              setProfileForm={setProfileForm}
              myListings={myListings}
              onDeleteListing={handleDeleteListing}
              onSubmit={handleUpdateProfile}
            />
          </Layout>
        ) : (
          <Navigate to="/login" />
        )} />
        <Route path="/requests" element={isAuthed ? (
          <Layout
            isAuthed={isAuthed}
            onLogout={handleLogout}
            profile={profile}
            search={search}
            setSearch={setSearch}
          >
            <Requests
              incoming={incoming}
              outgoing={outgoing}
              onDecision={handleDecision}
            />
          </Layout>
        ) : (
          <Navigate to="/login" />
        )} />
        <Route path="/messages" element={isAuthed ? (
          <Layout
            isAuthed={isAuthed}
            onLogout={handleLogout}
            profile={profile}
            search={search}
            setSearch={setSearch}
          >
            <Messages
              messages={messages}
              messageTarget={messageTarget}
              messageText={messageText}
              setMessageText={setMessageText}
              onSend={handleSendMessage}
              onCancel={() => setMessageTarget(null)}
            />
          </Layout>
        ) : (
          <Navigate to="/login" />
        )} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {isAuthed && (
        <RequestPanel
          selectedBook={selectedBook}
          requestForm={requestForm}
          setRequestForm={setRequestForm}
          onSubmit={handleCreateRequest}
          onCancel={() => setSelectedBook(null)}
        />
      )}
    </>
  );
}
