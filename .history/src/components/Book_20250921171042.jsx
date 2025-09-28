function Book({ title, price, image, url }) {
    return (
        <div className="book">
            <img src={image} alt={title} />
            <h3>{title}</h3>
            <p>{price}</p>
            <a href={url} target="_blank" rel="noopener noreferrer">
                <span>Learn more</span>
            </a>
        </div>
    );
}
export default Book;
