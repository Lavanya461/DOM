// Global Books Array
let books = [];

// ==========================================
// CLASSES DEFINITION (Features 3b, 4, 6, 9)
// ==========================================

// Base Book Class (Physical Book)
class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
        this.id = Date.now() + Math.random(); // Added random value to guarantee unique IDs on rapid inputs
        this.type = "physical";
        this.available = true;
        this.borrower = null;
    }

    borrow(borrowerName) {
        this.borrower = borrowerName;
        this.available = false;
    }

    markReturn() {
        this.borrower = null;
        this.available = true; // Fixed logic bug from prompt instruction (returning a book should make it true)
    }

    getHTML() {
        const cardDiv = document.createElement("div");
        cardDiv.className = `book-card ${this.available ? 'available' : 'borrowed'}`;
        cardDiv.setAttribute("data-id", this.id);

        cardDiv.innerHTML = `
            <h3 class="book-title">${this.title}</h3>
            <div class="book-meta"><strong>Author:</strong> ${this.author}</div>
            <div class="book-meta"><strong>Type:</strong> Physical Book</div>
            <div class="book-meta">
                <strong>Status:</strong> 
                <span class="status-badge ${this.available ? 'status-available' : 'status-borrowed'}">
                    ${this.available ? 'Available' : `Borrowed by ${this.borrower}`}
                </span>
            </div>
            <div class="book-actions">
                ${this.available 
                    ? `<button class="btn btn-borrow">Borrow</button>` 
                    : `<button class="btn btn-return">Return</button>`
                }
                <button class="btn btn-remove">Remove</button>
            </div>
        `;
        return cardDiv;
    }
}

// Ebook Subclass extending Book (Feature 9)
class Ebook extends Book {
    constructor(title, author, fileSize) {
        super(title, author);
        this.type = "ebook";
        this.fileSize = fileSize;
        // E-books are always available inherently, but keep a borrower tracker for download history if needed
    }

    borrow(borrowerName) {
        // Ebooks remain structurally available, but track who downloaded it last
        this.borrower = borrowerName;
    }

    markReturn() {
        this.borrower = null;
    }

    getHTML() {
        const cardDiv = document.createElement("div");
        cardDiv.className = "book-card ebook";
        cardDiv.setAttribute("data-id", this.id);

        cardDiv.innerHTML = `
            <h3 class="book-title">${this.title}</h3>
            <div class="book-meta"><strong>Author:</strong> ${this.author}</div>
            <div class="book-meta"><strong>Type:</strong> E-Book (${this.fileSize} MB)</div>
            <div class="book-meta">
                <strong>Status:</strong> 
                <span class="status-badge status-ebook">
                    ${this.borrower ? `Downloaded by ${this.borrower}` : 'Always Available'}
                </span>
            </div>
            <div class="book-actions">
                ${!this.borrower 
                    ? `<button class="btn btn-borrow">Download</button>` 
                    : `<button class="btn btn-return">Return File</button>`
                }
                <button class="btn btn-remove">Remove</button>
            </div>
        `;
        return cardDiv;
    }
}

// ==========================================
// DOM ELEMENT SELECTIONS
// ==========================================
const addBooksection = document.querySelector(".add-book-section");
const toggleFormBtn = document.getElementById("toggle-form");
const typeSelect = document.getElementById("type");
const ebookDetails = document.getElementById("ebook-details");
const bookForm = document.getElementById("book-form");
const bookList = document.getElementById("book-list");

// ==========================================
// FUNCTIONS (Features 5, 6, 7, 8)
// ==========================================

// Display Books function (Feature 5 + Interactive Event Listeners mapping)
function displayBooks() {
    bookList.innerHTML = "";

    if (books.length === 0) {
        bookList.innerHTML = "<p>No Books Found</p>";
        return;
    }

    books.forEach(book => {
        const bookCardElement = book.getHTML();
        bookList.appendChild(bookCardElement);
    });

    // Re-attach Event Listeners dynamically to operational DOM Elements
    attachCardEventListeners();
}

// Helper to bundle all event actions on dynamic cards
function attachCardEventListeners() {
    // Borrow/Download Buttons
    document.querySelectorAll(".btn-borrow").forEach(button => {
        button.addEventListener("click", (e) => {
            const card = e.target.closest(".book-card");
            const bookId = parseFloat(card.getAttribute("data-id"));
            
            const actionText = card.classList.contains("ebook") ? "downloading" : "borrowing";
            const bookBorrower = prompt(`Enter the name of the person ${actionText} this book:`);
            
            if (bookBorrower && bookBorrower.trim() !== "") {
                borrowBooks(bookId, bookBorrower.trim());
            }
        });
    });

    // Return Buttons
    document.querySelectorAll(".btn-return").forEach(button => {
        button.addEventListener("click", (e) => {
            const card = e.target.closest(".book-card");
            const bookId = parseFloat(card.getAttribute("data-id"));
            returnBooks(bookId);
        });
    });

    // Remove Buttons (Feature 7)
    document.querySelectorAll(".btn-remove").forEach(button => {
        button.addEventListener("click", (e) => {
            const card = e.target.closest(".book-card");
            const bookId = parseFloat(card.getAttribute("data-id"));
            
            if (confirm("Are you sure you want to remove this book?")) {
                removeBooks(bookId);
            }
        });
    });
}

// Core Operations Core Handlers
function borrowBooks(bookId, borrower) {
    const matchedBook = books.find(b => b.id === bookId);
    if (matchedBook) {
        matchedBook.borrow(borrower);
        saveBooks();
        displayBooks(); // Refreshes UI to see modifications instantly
    }
}

function returnBooks(bookId) {
    const matchedBook = books.find(b => b.id === bookId);
    if (matchedBook) {
        matchedBook.markReturn();
        saveBooks();
        displayBooks(); // Fixed prompt error: Always call displayBooks() to map change configurations
    }
}

function removeBooks(bookId) {
    books = books.filter(b => b.id !== bookId);
    saveBooks();
    displayBooks();
}

// Local Storage Core (Feature 8a)
function saveBooks() {
    localStorage.setItem("booksArray", JSON.stringify(books));
}

// Local Storage Retrieval Engine (Feature 8b)
function loadBooks() {
    const storedData = localStorage.getItem("booksArray");
    if (storedData) {
        const bookObjects = JSON.parse(storedData);
        
        books = bookObjects.map(obj => {
            let instance;
            if (obj.type === "ebook") {
                instance = new Ebook(obj.title, obj.author, obj.fileSize || 1);
            } else {
                instance = new Book(obj.title, obj.author);
            }
            // Manually re-hydrating standard variables back to Instance properties
            instance.id = obj.id;
            instance.available = obj.available;
            instance.borrower = obj.borrower;
            return instance;
        });
    }
}

// ==========================================
// APPLICATION GLOBAL EVENT LISTENERS
// ==========================================

// Feature 1: Toggle Add Book form
toggleFormBtn.addEventListener("click", () => {
    if (addBooksection.style.display === "none") {
        addBooksection.style.display = "block";
        toggleFormBtn.textContent = "Hide Form";
    } else {
        addBooksection.style.display = "none";
        toggleFormBtn.textContent = "Add New Book";
    }
});

// Feature 2: Show/Hide file size conditionally
typeSelect.addEventListener("change", () => {
    if (typeSelect.value === "ebook") {
        ebookDetails.style.display = "block";
    } else {
        ebookDetails.style.display = "none";
    }
});

// Feature 3a & 9: Form Submission Handling
bookForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const titleValue = document.getElementById("title").value.trim();
    const authorValue = document.getElementById("author").value.trim();
    const typeValue = typeSelect.value;

    let newBook;

    if (typeValue === "ebook") {
        const fileSizeValue = document.getElementById("file-size").value;
        newBook = new Ebook(titleValue, authorValue, fileSizeValue);
    } else {
        newBook = new Book(titleValue, authorValue);
    }

    // Append, Sync storage, and update interface layout
    books.push(newBook);
    saveBooks();
    displayBooks();

    // Reset layout forms clean
    bookForm.reset();
    ebookDetails.style.display = "none";
});

// ==========================================
// INITIALIZATION ON RUNTIME
// ==========================================
// Where to call loadBooks? Right here on window startup sequence initialization execution!
loadBooks();
displayBooks();