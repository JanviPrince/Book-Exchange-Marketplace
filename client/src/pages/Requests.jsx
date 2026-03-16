export default function Requests({ incoming, outgoing, onDecision }) {
  return (
    <section className="page-section">
      <div className="section-head">
        <div>
          <h2>Requests</h2>
        </div>
      </div>

      <div className="grid-two">
        <div className="card">
          <h3>Incoming</h3>
          {incoming.length === 0 && <p className="muted">No incoming requests.</p>}
          {incoming.map((req) => (
            <div className="request-item" key={req._id}>
              <div>
                <strong>{req.book?.title}</strong>
                <div className="muted">From: {req.requester?.name}</div>
                <div className="muted">Type: {req.type}</div>
                {req.offeredPrice != null && <div className="muted">Offer: ${req.offeredPrice}</div>}
                {req.message && <div className="muted">Message: {req.message}</div>}
                <div className={`pill ${req.status}`}>{req.status}</div>
              </div>
              {req.status === "pending" && (
                <div className="row">
                  <button className="btn" onClick={() => onDecision(req._id, "accepted")}>Accept</button>
                  <button className="btn btn-ghost" onClick={() => onDecision(req._id, "declined")}>Decline</button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="card">
          <h3>Outgoing</h3>
          {outgoing.length === 0 && <p className="muted">No outgoing requests.</p>}
          {outgoing.map((req) => (
            <div className="request-item" key={req._id}>
              <div>
                <strong>{req.book?.title}</strong>
                <div className="muted">To: {req.book?.owner?.name}</div>
                <div className="muted">Type: {req.type}</div>
                {req.offeredPrice != null && <div className="muted">Offer: ${req.offeredPrice}</div>}
                {req.message && <div className="muted">Message: {req.message}</div>}
                <div className={`pill ${req.status}`}>{req.status}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
