import { FiFileText, FiPackage, FiTrash2 } from "react-icons/fi";

function formatPrice(price) {
  const value = Number(price);
  if (Number.isNaN(value)) return price;
  return value.toFixed(2);
}

function ListingEmptyState() {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <FiPackage />
      </div>
      <h3>No listings yet</h3>
      <p>Your books for sale or exchange will appear here once you publish them.</p>
    </div>
  );
}

export default function Listings({ myListings, profile, onDelete }) {
  return (
    <section className="page-section">
      <div className="section-head section-head-market">
        <div>
          <h2>My Listings</h2>
          <p>Manage your published inventory, check pricing, and remove inactive books.</p>
        </div>
      </div>

      <div className="book-grid">
        {myListings.length === 0
          ? <ListingEmptyState />
          : myListings.map((book) => (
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
                      <strong>{profile?.name || "You"}</strong>
                    </div>
                  </div>

                  <div className="book-footer">
                    <div className="book-price-block">
                      <span className="book-price-label">Listed price</span>
                      <strong className="book-price">${formatPrice(book.price)}</strong>
                    </div>
                    {book.pdfUrl && (
                      <a className="attachment-link" href={book.pdfUrl} target="_blank" rel="noreferrer">
                        <FiFileText />
                        <span>View PDF</span>
                      </a>
                    )}
                    <div className="book-actions">
                      <button className="btn btn-ghost btn-danger" onClick={() => onDelete?.(book._id)}>
                        <FiTrash2 />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
      </div>
    </section>
  );
}
