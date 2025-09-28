import Book from "./components/Book";
import AddButton from "./components/AddButton";
import booksData from "../data/books.json";
function App() {
    return (
        <div className="App">
            <header>
                <h1>🐛Em's Book Catalogue🐛</h1>
            </header>

            <main>
                <div className="books-container">
                    <div className="add-button-column">
                        <AddButton />
                    </div>
                    <div className="books-grid">
                        {booksData.map((book) => (
                            <Book
                                key={book.isbn13}
                                title={book.title}
                                price={book.price}
                                image={book.image}
                                url={book.url}
                            />
                        ))}
                    </div>
                </div>
            </main>

            <footer>
                <p>&copy; Emmalee Dhaliwal, 2025</p>
            </footer>
        </div>
    );
}

export default App;
