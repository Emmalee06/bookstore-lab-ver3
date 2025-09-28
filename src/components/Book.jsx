import { useState } from "react";

function Book({ title, price, image, url, onRemove }) {
    const [isSelected, setIsSelected] = useState(false);

    const handleBookClick = () => {
        setIsSelected(!isSelected);
    };

    const handleRemove = (e) => {
        e.stopPropagation(); // Prevent book selection when clicking remove
        if (onRemove) {
            onRemove();
        }
    };

    return (
        <div
            className={`book ${isSelected ? "selected" : ""}`}
            onClick={handleBookClick}
        >
            <span className="remove-button" onClick={handleRemove}>
                ×
            </span>
            <img src={image} alt={title} />
            <h3>{title}</h3>
            <p>{price}</p>
            <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
            >
                <span>Learn more</span>
            </a>
        </div>
    );
}

export default Book;
