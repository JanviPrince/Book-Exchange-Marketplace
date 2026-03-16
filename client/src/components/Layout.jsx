import { NavLink } from "react-router-dom";
import { FiLogOut, FiSearch, FiUser } from "react-icons/fi";

function getInitials(name) {
  if (!name) return "BX";
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Layout({
  isAuthed,
  onLogout,
  showNav = true,
  profile,
  search,
  setSearch,
  children,
}) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-main">
          <div className="brand">
            <div className="logo">BX</div>
            <div>
              <h1>Book Exchange</h1>
              <p>Discover, trade, and message trusted sellers.</p>
            </div>
          </div>

          {isAuthed && showNav && (
            <label className="nav-search" aria-label="Search books">
              <FiSearch />
              <input
                value={search}
                onChange={(e) => setSearch?.(e.target.value)}
                placeholder="Search by title, author, or seller"
              />
            </label>
          )}
        </div>

        <div className="top-actions">
          {isAuthed ? (
            <>
              <NavLink className="profile-chip" to="/profile" aria-label="Profile">
                <span className="profile-avatar">
                  {profile?.avatarUrl ? <img src={profile.avatarUrl} alt={profile?.name || "Profile"} /> : getInitials(profile?.name)}
                </span>
                <span className="profile-copy">
                  <strong>{profile?.name || "Reader"}</strong>
                  <span>{profile?.email || "Marketplace profile"}</span>
                </span>
              </NavLink>
              <button className="btn btn-ghost btn-icon" onClick={onLogout}>
                <FiLogOut />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <NavLink className="btn btn-ghost" to="/login">Sign In</NavLink>
              <NavLink className="btn" to="/signup">Sign Up</NavLink>
            </>
          )}
        </div>
      </header>

      {showNav && (
        <nav className="nav">
          <NavLink to="/" end>Browse</NavLink>
          {isAuthed && <NavLink to="/add">Sell a Book</NavLink>}
          {isAuthed && <NavLink to="/listings">My Listings</NavLink>}
          {isAuthed && <NavLink to="/requests">Requests</NavLink>}
          {isAuthed && <NavLink to="/messages">Messages</NavLink>}
          {isAuthed && (
            <div className="nav-user-hint">
              <FiUser />
              <span>{profile?.name || "Reader account"}</span>
            </div>
          )}
        </nav>
      )}

      <main className="main">
        {children}
      </main>
    </div>
  );
}
