export default function Messages({ messages, messageTarget, messageText, setMessageText, onSend, onCancel }) {
  return (
    <section className="page-section">
      <div className="section-head">
        <div>
          <h2>Messages</h2>
        </div>
      </div>

      {messageTarget && (
        <form className="card form-grid" onSubmit={onSend}>
          <h3>Message {messageTarget.toName || "User"}</h3>
          <input
            placeholder={`Write a message about ${messageTarget.bookTitle || "a book"}`}
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
          />
          <div className="row form-actions">
            <button className="btn" type="submit">Send</button>
            <button className="btn btn-ghost" type="button" onClick={onCancel}>Cancel</button>
          </div>
        </form>
      )}

      <div className="card">
        {messages.length === 0 && <p className="muted">No messages yet.</p>}
        {messages.map((m) => (
          <div className="request-item" key={m._id}>
            <div>
              <div className="muted">From: {m.from?.name}</div>
              <div className="muted">To: {m.to?.name}</div>
              {m.book?.title && <div className="muted">Book: {m.book.title}</div>}
              <div>{m.text}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
