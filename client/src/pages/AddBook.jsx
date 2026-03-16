export default function AddBook({
  bookForm,
  setBookForm,
  bookImage,
  setBookImage,
  bookPdf,
  setBookPdf,
  onSubmit,
}) {
  return (
    <section className="page-section">
      <div className="section-head">
        <div>
          <h2>Add a Listing</h2>
        </div>
      </div>
      <form className="card form-grid" onSubmit={onSubmit}>
        <input
          placeholder="Title"
          value={bookForm.title}
          onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })}
          required
        />
        <input
          placeholder="Author"
          value={bookForm.author}
          onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })}
          required
        />
        <input
          placeholder="Price"
          type="number"
          min="0"
          step="0.01"
          value={bookForm.price}
          onChange={(e) => setBookForm({ ...bookForm, price: e.target.value })}
          required
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setBookImage(e.target.files?.[0] || null)}
        />
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setBookPdf(e.target.files?.[0] || null)}
        />
        {bookPdf && <p className="file-hint">PDF attached: {bookPdf.name}</p>}
        <button className="btn" type="submit">Publish Listing</button>
      </form>
    </section>
  );
}
