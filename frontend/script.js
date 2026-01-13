const quoteText = document.getElementById("display-quote-text");
const quoteAuthor = document.getElementById("display-quote-author");

const modal = document.getElementById("modal");
const modalBtn = document.getElementById("modal-btn");

/* ===== FETCH QUOTE ===== */
function fetchQuote() {
    fetch("http://127.0.0.1:5000/api/quote")
        .then(res => res.json())
        .then(data => {
            quoteText.textContent = data.text;
            quoteAuthor.textContent = data.author ? `— ${data.author}` : "";
        })
        .catch(() => {
            quoteText.textContent = "Failed to load quote";
            quoteAuthor.textContent = "";
        });
}

fetchQuote();
setInterval(fetchQuote, 5000);

/* ===== MODAL LOGIC ===== */
modalBtn.addEventListener("click", () => {
    if (modal.style.display === "flex") {
        closeModal();
    } else {
        openModal();
    }
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

function openModal() {
    modal.style.display = "flex";
    modalBtn.textContent = "×";

    // Reset modal state
    formMessage.textContent = "";
    quoteForm.style.display = "block";
}



function closeModal() {
    modal.style.display = "none";
    modalBtn.classList.remove("open");
    modalBtn.textContent = "+"
}
