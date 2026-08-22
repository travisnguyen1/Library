const myLibrary = [];

class Book {
  constructor(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
  }

  toggleRead() {
    this.read = !this.read;
  }
}

function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
  return book;
}

function removeBookFromLibrary(id) {
  const index = myLibrary.findIndex((book) => book.id === id);
  if (index !== -1) {
    myLibrary.splice(index, 1);
  }
}

function createBookCard(book) {
  const card = document.createElement("div");
  card.classList.add("book-card");
  card.dataset.id = book.id;

  const title = document.createElement("h3");
  title.textContent = book.title;

  const author = document.createElement("p");
  author.classList.add("author");
  author.textContent = `by ${book.author}`;

  const pages = document.createElement("p");
  pages.classList.add("pages");
  pages.textContent = `${book.pages} pages`;

  const buttonRow = document.createElement("div");
  buttonRow.classList.add("card-buttons");

  const toggleReadBtn = document.createElement("button");
  toggleReadBtn.classList.add("toggle-read-btn", book.read ? "read" : "unread");
  toggleReadBtn.textContent = book.read ? "Read" : "Not Read";
  toggleReadBtn.addEventListener("click", () => {
    book.toggleRead();
    displayBooks();
  });

  const removeBtn = document.createElement("button");
  removeBtn.classList.add("remove-btn");
  removeBtn.textContent = "Remove";
  removeBtn.addEventListener("click", () => {
    removeBookFromLibrary(book.id);
    displayBooks();
  });

  buttonRow.append(toggleReadBtn, removeBtn);
  card.append(title, author, pages, buttonRow);

  return card;
}

function displayBooks() {
  const container = document.getElementById("book-container");
  container.textContent = "";

  myLibrary.forEach((book) => {
    container.appendChild(createBookCard(book));
  });
}

const dialog = document.getElementById("book-dialog");
const newBookBtn = document.getElementById("new-book-btn");
const cancelBtn = document.getElementById("cancel-btn");
const bookForm = document.getElementById("book-form");

newBookBtn.addEventListener("click", () => {
  bookForm.reset();
  dialog.showModal();
});

cancelBtn.addEventListener("click", () => {
  dialog.close();
});

bookForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = Number(document.getElementById("pages").value);
  const read = document.getElementById("read").checked;

  addBookToLibrary(title, author, pages, read);
  displayBooks();

  bookForm.reset();
  dialog.close();
});

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, true);
addBookToLibrary("1984", "George Orwell", 328, false);
addBookToLibrary("Dune", "Frank Herbert", 412, false);

displayBooks();
