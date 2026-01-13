const quoteForm = document.getElementById("quote-form");
const quoteTextInput = document.getElementById("modal-quote-text");
const quoteAuthorInput = document.getElementById("modal-quote-author");
const formMessage = document.getElementById("form-message");

quoteForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const text = quoteTextInput.value.trim();
    const author = quoteAuthorInput.value.trim();

    if (!text) {
        formMessage.textContent = "Quote cannot be empty";
        return;
    }

    fetch("http://127.0.0.1:5000/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quote: text, author: author })
    })
    .then(res => res.json())
    .then(data => {
        // Hide form
        quoteForm.style.display = "none";

        // Show message
        formMessage.textContent = data.message;

        // Refresh displayed quote
        fetchQuote();

        // After 1.5s, reset everything
        setTimeout(() => {
            formMessage.textContent = "";
            quoteForm.reset();
            quoteForm.style.display = "block";
            closeModal();
        }, 1500);
    })

    .catch(() => {
        formMessage.textContent = "Failed to add quote";
    });
});
