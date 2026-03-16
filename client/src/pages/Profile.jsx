import { FiCalendar, FiFileText, FiMail, FiPackage, FiTrash2, FiUser } from "react-icons/fi";

function formatDate(value) {
  if (!value) return "Unknown";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unknown";
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatPrice(price) {
  const value = Number(price);
  if (Number.isNaN(value)) return price;
  return value.toFixed(2);
}

function initials(name) {
  if (!name) return "BX";
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Profile({
  profile,
  profileForm,
  setProfileForm,
  myListings,
  onDeleteListing,
  onSubmit,
}) {
  const listingCount = myListings.length;

  return (
    <section className="page-section">
      <div className="section-head section-head-market">
        <div>
          <h2>Your Profile</h2>
          <p>Manage your account details, profile picture, and your active marketplace listings.</p>
        </div>
      </div>

      <div className="profile-layout">
        <section className="profile-summary card">
          <div className="profile-summary-top">
            <div className="profile-summary-avatar">
              {profile?.avatarUrl ? (
                <img src={profile.avatarUrl} alt={profile?.name || "Profile"} />
              ) : (
                initials(profile?.name)
              )}
            </div>

            <div className="profile-summary-copy">
              <h3>{profile?.name || "Reader"}</h3>
              <p>{profile?.bio || "Add a short bio so buyers and sellers know more about you."}</p>
            </div>
          </div>

          <div className="profile-meta-list">
            <div className="profile-meta-item">
              <FiMail />
              <div>
                <span>Email</span>
                <strong>{profile?.email || "Unknown"}</strong>
              </div>
            </div>
            <div className="profile-meta-item">
              <FiCalendar />
              <div>
                <span>Joined</span>
                <strong>{formatDate(profile?.createdAt)}</strong>
              </div>
            </div>
            <div className="profile-meta-item">
              <FiPackage />
              <div>
                <span>Listings</span>
                <strong>{listingCount}</strong>
              </div>
            </div>
          </div>
        </section>

        <form className="card profile-form" onSubmit={onSubmit}>
          <div className="profile-form-head">
            <h3>Edit Profile</h3>
            <p>Update how your profile appears across the marketplace.</p>
          </div>

          <label className="form-group">
            <span>Name</span>
            <input
              placeholder="Name"
              value={profileForm.name}
              onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
            />
          </label>

          <label className="form-group">
            <span>Email</span>
            <input value={profile?.email || ""} disabled readOnly />
          </label>

          <label className="form-group">
            <span>Profile Picture URL</span>
            <input
              placeholder="Avatar URL"
              value={profileForm.avatarUrl}
              onChange={(e) => setProfileForm({ ...profileForm, avatarUrl: e.target.value })}
            />
          </label>

          <label className="form-group">
            <span>Bio</span>
            <textarea
              placeholder="Tell the community what you like to read or trade."
              value={profileForm.bio}
              onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
            />
          </label>

          <button className="btn" type="submit">
            <FiUser />
            <span>Save Profile</span>
          </button>
        </form>
      </div>

      <section className="page-section">
        <div className="section-head section-head-market">
          <div>
            <h2>My Listed Books</h2>
            <p>All books currently attached to your account. You can remove any listing here.</p>
          </div>
        </div>

        <div className="book-grid">
          {listingCount === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <FiPackage />
              </div>
              <h3>No books listed yet</h3>
              <p>Add your first book to start showing up in the marketplace and build your profile.</p>
            </div>
          ) : (
            myListings.map((book) => (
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
                      <button className="btn btn-ghost btn-danger" onClick={() => onDeleteListing?.(book._id)} type="button">
                        <FiTrash2 />
                        <span>Delete Listing</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </section>
  );
}
