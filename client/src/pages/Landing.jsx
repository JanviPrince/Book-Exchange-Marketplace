import { useNavigate } from "react-router-dom";
import { FiTarget, FiDollarSign, FiUsers, FiPackage, FiGlobe, FiStar } from "react-icons/fi";
import { FaBook, FaBookOpen, FaBookReader } from "react-icons/fa";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-wrapper">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <FaBook className="badge-icon" /> Welcome to Book Exchange
          </div>
          <h1 className="hero-title">Discover Your Next Great Read</h1>
          <p className="hero-subtitle">
            Buy, sell, and exchange books with our vibrant community. Find rare editions, save money, and share your love of reading.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => navigate("/signup")}>
              Get Started
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-book book-1"><FaBook /></div>
          <div className="floating-book book-2"><FaBookOpen /></div>
          <div className="floating-book book-3"><FaBookReader /></div>
          <div className="floating-book book-4"><FaBook /></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="browse">
        <h2 className="section-title">Why Choose Book Exchange?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon"><FiTarget /></div>
            <h3>Find Every Book</h3>
            <p>Search through thousands of books from classic novels to the latest releases. Filter by title, author, or genre.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><FiDollarSign /></div>
            <h3>Save Money</h3>
            <p>Buy second-hand books at a fraction of the retail price or exchange them for books you want to read.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><FiUsers /></div>
            <h3>Connect & Trade</h3>
            <p>Message other book lovers, negotiate trades, and build a community of readers who share your interests.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><FiPackage /></div>
            <h3>Easy Process</h3>
            <p>List your books in seconds, manage requests, and track your inventory all in one simple dashboard.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><FiGlobe /></div>
            <h3>Global Reach</h3>
            <p>Connect with readers worldwide. Expand your collection with books from different regions and cultures.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><FiStar /></div>
            <h3>Trusted Community</h3>
            <p>Rate and review sellers. Our community-driven platform ensures safe and fair transactions.</p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works" id="how">
        <h2 className="section-title">How It Works</h2>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Create Account</h3>
            <p>Sign up in seconds with your email and create your reader profile.</p>
          </div>
          <div className="step-arrow">{"->"}</div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>List Your Books</h3>
            <p>Add books you want to sell or trade with photos, prices, and descriptions.</p>
          </div>
          <div className="step-arrow">{"->"}</div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Browse & Connect</h3>
            <p>Explore thousands of listings and message sellers to negotiate deals.</p>
          </div>
          <div className="step-arrow">{"->"}</div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Trade & Enjoy</h3>
            <p>Complete the exchange and start reading your new favorite books!</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stat-item">
          <div className="stat-number">50K+</div>
          <div className="stat-label">Active Members</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">100K+</div>
          <div className="stat-label">Books Listed</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">25K+</div>
          <div className="stat-label">Successful Trades</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">4.9/5</div>
          <div className="stat-label">Community Rating</div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Start Your Book Journey?</h2>
        <p>Join our community of book lovers and discover your next favorite read.</p>
        <button className="btn btn-primary btn-large" onClick={() => navigate("/signup")}>
          Create Your Free Account Now
        </button>
      </section>

      {/* Footer */}
      <footer className="footer" id="about">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About Us</h4>
            <p>Book Exchange is a community-driven platform for book lovers to buy, sell, and trade books from around the world.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#browse">Browse Books</a></li>
              <li><a href="#how">How It Works</a></li>
              <li><a href="#about">About</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: support@bookexchange.com</p>
            <p>Phone: +1 (555) 123-4567</p>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#facebook">Facebook</a>
              <a href="#twitter">X</a>
              <a href="#instagram">Instagram</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Book Exchange. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
