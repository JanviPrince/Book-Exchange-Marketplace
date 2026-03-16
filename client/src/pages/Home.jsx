import { FiBookOpen, FiFileText, FiMessageCircle, FiSearch, FiShoppingBag } from "react-icons/fi";

function formatPrice(price) {
  const value = Number(price);
  if (Number.isNaN(value)) return price;
  return value.toFixed(2);
}

function BookCard({ book, isAuthed, profile, onRequestOpen, onMessageOpen }) {
  const canMessage = isAuthed && book.owner?._id && book.owner._id !== profile?._id;

  return (
    <article className="book-card" key={book._id}>
      <div className="book-art">
        {book.imageUrl ? (
          <img src={book.imageUrl} alt={book.title} />
        ) : (
          <div className="book-fallback">{book.title.slice(0, 1)}</div>
        )}
        <span className={`pill book-status ${book.status}`}>{book.status}</span>
      </div>

      <div className="book-body">
        <div className="book-copy">
          <h3>{book.title}</h3>
          <p className="book-author">{book.author}</p>
          <div className="seller-line">
            <span>Seller</span>
            <strong>{book.owner?.name || "Community seller"}</strong>
          </div>
        </div>

        <div className="book-footer">
          <div className="book-price-block">
            <span className="book-price-label">Marketplace price</span>
            <strong className="book-price">${formatPrice(book.price)}</strong>
          </div>
          {book.pdfUrl && (
            <a className="attachment-link" href={book.pdfUrl} target="_blank" rel="noreferrer">
              <FiFileText />
              <span>View PDF</span>
            </a>
          )}
          <div className="book-actions">
            {isAuthed && book.status === "available" && (
              <button className="btn" onClick={() => onRequestOpen(book)}>
                <FiShoppingBag />
                <span>Request</span>
              </button>
            )}
            {canMessage && (
              <button className="btn btn-ghost" onClick={() => onMessageOpen(book)}>
                <FiMessageCircle />
                <span>Message Seller</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function BookSkeleton() {
  return (
    <article className="book-card skeleton-card" aria-hidden="true">
      <div className="book-art skeleton shimmer" />
      <div className="book-body">
        <div className="skeleton-line shimmer title" />
        <div className="skeleton-line shimmer short" />
        <div className="skeleton-line shimmer medium" />
        <div className="skeleton-footer">
          <div className="skeleton-line shimmer short" />
          <div className="skeleton-line shimmer button" />
        </div>
      </div>
    </article>
  );
}

function EmptyState({ search }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <FiBookOpen />
      </div>
      <h3>{search ? "No books match your search" : "No books listed yet"}</h3>
      <p>
        {search
          ? "Try a different title, author, or seller name to broaden the results."
          : "Once sellers start listing books, they will appear here in the marketplace."}
      </p>
    </div>
  );
}

export default function Home({
  books,
  booksLoading,
  search,
  setSearch,
  isAuthed,
  profile,
  onRequestOpen,
  onMessageOpen,
}) {
  return (
    <section className="page-section marketplace-page">
      <div className="market-hero">
        <div>
          <span className="eyebrow">Marketplace</span>
          <h2>Find great used books from trusted readers.</h2>
          <p>
            Browse curated listings, compare prices, and connect directly with sellers in a cleaner
            community marketplace.
          </p>
        </div>

        <div className="market-hero-panel">
          <label className="hero-search" aria-label="Search books">
            <FiSearch />
            <input
              className="search"
              placeholder="Search books, authors, or sellers"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <div className="hero-stats">
            <div>
              <strong>{books.length}</strong>
              <span>Active listings</span>
            </div>
            <div>
              <strong>{isAuthed ? "Live" : "Guest"}</strong>
              <span>{isAuthed ? "Buyer access" : "Preview mode"}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="section-head section-head-market">
        <div>
          <h2>Recommended for Readers</h2>
          <p>Fresh listings with direct seller messaging and fast request actions.</p>
        </div>
      </div>

      <div className="book-grid">
        {booksLoading
          ? Array.from({ length: 8 }).map((_, index) => <BookSkeleton key={index} />)
          : books.length === 0
            ? <EmptyState search={search} />
            : books.map((book) => (
                <BookCard
                  key={book._id}
                  book={book}
                  isAuthed={isAuthed}
                  profile={profile}
                  onRequestOpen={onRequestOpen}
                  onMessageOpen={onMessageOpen}
                />
              ))}
      </div>
    </section>
  );
}
