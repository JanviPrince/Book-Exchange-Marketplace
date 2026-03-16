import { Link } from "react-router-dom";
import { FaBookOpen, FaHandshake, FaPiggyBank } from "react-icons/fa";

export default function Signup({ registerForm, setRegisterForm, onRegister }) {
  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-brand">
              <Link className="auth-logo" to="/" aria-label="Go to landing page">
                <FaBookOpen />
              </Link>
            </div>
            <h1>Create Account</h1>
          </div>

          <form className="auth-form" onSubmit={onRegister}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                placeholder="John Doe"
                value={registerForm.name}
                onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={registerForm.email}
                onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Create a strong password"
                value={registerForm.password}
                onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                required
              />
              <small className="form-hint">Must be at least 6 characters</small>
            </div>

            <button className="btn btn-primary btn-full" type="submit">
              Create Account
            </button>
          </form>

          <div className="auth-footer">
            <p>Already have an account? <Link to="/login">Sign In</Link></p>
          </div>
        </div>

        <div className="auth-info">
          <div className="info-card">
            <div className="info-icon"><FaBookOpen /></div>
            <h3>Discover Books</h3>
            <p>Browse thousands of books from our community members</p>
          </div>
          <div className="info-card">
            <div className="info-icon"><FaHandshake /></div>
            <h3>Connect & Trade</h3>
            <p>Message sellers and negotiate the best deals</p>
          </div>
          <div className="info-card">
            <div className="info-icon"><FaPiggyBank /></div>
            <h3>Save Money</h3>
            <p>Get books at unbeatable prices or trade for free</p>
          </div>
        </div>
      </div>
    </div>
  );
}
