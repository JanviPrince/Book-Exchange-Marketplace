export default function RequestPanel({ selectedBook, requestForm, setRequestForm, onSubmit, onCancel }) {
  if (!selectedBook) return null;
  return (
    <div className="drawer">
      <div className="drawer-card">
        <h3>Request {selectedBook.title}</h3>
        <form className="form-grid" onSubmit={onSubmit}>
          <select
            value={requestForm.type}
            onChange={(e) => setRequestForm({ ...requestForm, type: e.target.value })}
          >
            <option value="purchase">Purchase</option>
            <option value="exchange">Exchange</option>
          </select>
          <input
            placeholder="Offer price (optional)"
            type="number"
            min="0"
            step="0.01"
            value={requestForm.offeredPrice}
            onChange={(e) => setRequestForm({ ...requestForm, offeredPrice: e.target.value })}
          />
          <input
            placeholder="Message (optional)"
            value={requestForm.message}
            onChange={(e) => setRequestForm({ ...requestForm, message: e.target.value })}
          />
          <div className="row">
            <button className="btn" type="submit">Send Request</button>
            <button className="btn btn-ghost" type="button" onClick={onCancel}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
