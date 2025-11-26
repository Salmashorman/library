import "bootstrap/dist/css/bootstrap.css"
import axios from 'axios'
import './app.css'
import { useEffect, useState } from "react";
function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {

    try {
      const res = await axios.get("https://www.dbooks.org/api/recent");
      setBooks(res.data.books);
      console.log(res.data.books)

    } catch (error) {
      setError("Failed to fetch books");
    } finally {
      setLoading(false);
    }
  }

  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      (b.subtitle && b.subtitle.toLowerCase().includes(search.toLowerCase()))
  )

  if (loading)
    return <div className="text-center p-4 fs-3">Loading...</div>

  if (error)
    return <div className="text-center p-4 text-danger">{error}</div>

  return (
    <>
      <div className="container py-5 bg-light min-vh-100">
        <h1 className="text-center mb-4 fw-bold">Recent Books</h1>
        <div className="col-md-6 mx-auto mb-4">
          <input
            type="text"
            placeholder="Search for a book..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-control form-control-lg"
          />
        </div>
        <div className="row g-4">
          {filteredBooks.map((book) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={book.id}>
              <div className="card h-100 shadow-sm border-0 rounded-3">
                <img
                  src={book.image}
                  alt={book.title}
                  className="card-img-top"
                  style={{ objectFit: "contain" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold">{book.title}</h5>
                  <p className="card-text text-muted small">{book.subtitle}</p>
                  <a
                    href={book.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto btn btn-primary w-100">
                    View Book
                  </a>
                </div>

              </div>
            </div>

          ))}

        </div>

      </div>
    </>
  );
}

export default App;