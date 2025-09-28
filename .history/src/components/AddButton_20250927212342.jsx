import { useState } from "react";
import Modal from "./Modal";
import BookForm from "./BookForm";

function AddButton() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    const handleFormSubmit = (bookData) => {
        // Handle the form submission here
        // For now, just log the data and close modal
        console.log("New book data:", bookData);
        closeModal();
    };

    return (
        <>
            <div className="add-button" onClick={openModal}>
                <h2>+</h2>
                <p>New</p>
            </div>

            <Modal isOpen={isModalOpen} onClose={closeModal}>
                <BookForm onSubmit={handleFormSubmit} />
            </Modal>
        </>
    );
}

export default AddButton;
