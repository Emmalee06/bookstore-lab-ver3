import { useState } from "react";
import Book from "./components/Book";
import AddButton from "./components/AddButton";
import booksData from "../data/books.json";

function App() {
    const [books, setBooks] = useState(booksData);

    const removeBook = (isbn13) => {
        setBooks(books.filter((book) => book.isbn13 !== isbn13));
    };

    return (
        <div className="App">
            <header>
                <h1>📖Em's Book Catalogue📖</h1>
            </header>

            <main>
                <div className="books-container">
                    <div className="add-button-column">
                        <AddButton />
                    </div>
                    <div className="books-grid">
                        {books.map((book) => (
                            <Book
                                key={book.isbn13}
                                title={book.title}
                                price={book.price}
                                image={book.image}
                                url={book.url}
                                onRemove={() => removeBook(book.isbn13)}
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
