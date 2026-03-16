import { useNavigate, Link } from "react-router-dom";
import { FaAward, FaLock, FaBook } from "react-icons/fa";

export default function Login({ loginForm, setLoginForm, onLogin }) {
  const navigate = useNavigate();

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h1>Welcome Back</h1>
          </div>

          <form className="auth-form" onSubmit={onLogin}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                required
              />
            </div>

            <div className="form-options">
              <a href="#forgot" className="forgot-link">Forgot password?</a>
            </div>

            <button className="btn btn-primary btn-full" type="submit">
              Sign In
            </button>
          </form>

          <div className="auth-footer">
            <p>Don't have an account? <Link to="/signup">Create one</Link></p>
          </div>
        </div>

        <div className="auth-info">
          <div className="info-card">
            <div className="info-icon"><FaAward /></div>
            <h3>Quality Books</h3>
            <p>Find books in excellent condition from trusted members</p>
          </div>
          <div className="info-card">
            <div className="info-icon"><FaLock /></div>
            <h3>Secure & Safe</h3>
            <p>Your data is protected and transactions are verified</p>
          </div>
          <div className="info-card">
            <div className="info-icon"><FaBook /></div>
            <h3>Grow Your Library</h3>
            <p>Expand your collection without breaking the bank</p>
          </div>
        </div>
      </div>
    </div>
  );
}
