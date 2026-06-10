document.addEventListener("DOMContentLoaded", () => {

  let books = [];

  const form = document.getElementById("book-form");
  const list = document.getElementById("book-list");
  const type = document.getElementById("type");
  const fileSize = document.getElementById("file-size");

  // show ebook field
  type.addEventListener("change", () => {
    fileSize.style.display = type.value === "ebook" ? "block" : "none";
  });

  // book class
  class Book {
    constructor(title, author, type, size) {
      this.id = Date.now();
      this.title = title;
      this.author = author;
      this.type = type;
      this.size = size;
      this.available = true;
      this.borrower = null;
    }

    borrow(name) {
      this.available = false;
      this.borrower = name;
    }

    returnBook() {
      this.available = true;
      this.borrower = null;
    }
  }

  // add book
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const typeValue = type.value;
    const sizeValue = fileSize.value;

    const book = new Book(title, author, typeValue, sizeValue);

    books.push(book);

    render();

    form.reset();
    fileSize.style.display = "none";
  });

  // render books
  function render() {
    list.innerHTML = "";

    if (books.length === 0) {
      list.innerHTML = "<p>No Books Found</p>";
      return;
    }

    books.forEach(book => {
      const div = document.createElement("div");
      div.className = "book-card";

      div.innerHTML = `
        <h3>${book.title}</h3>
        <p>${book.author}</p>
        <p>${book.available ? "Available" : "Borrowed by " + book.borrower}</p>
        <button class="borrow">Borrow</button>
        <button class="return">Return</button>
        <button class="remove">Remove</button>
      `;

      div.querySelector(".borrow").onclick = () => {
        const name = prompt("Enter name");
        if (name) book.borrow(name);
        render();
      };

      div.querySelector(".return").onclick = () => {
        book.returnBook();
        render();
      };

      div.querySelector(".remove").onclick = () => {
        books = books.filter(b => b.id !== book.id);
        render();
      };

      list.appendChild(div);
    });
  }

});