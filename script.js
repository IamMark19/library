const myLibrary = [];

function Book(title, author, pages, read) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

// Prototype method to toggle read status
Book.prototype.toggleRead = function() {
  this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
  renderLibrary();
}

function removeBook(id) {
  const index = myLibrary.findIndex(book => book.id === id);
  if (index !== -1) {
    myLibrary.splice(index, 1);
    renderLibrary();
  }
}

function toggleReadStatus(id) {
  const book = myLibrary.find(book => book.id === id);
  if (book) {
    book.toggleRead();
    renderLibrary();
  }
}

// Display books on the page
function renderLibrary() {
  const libraryDiv = document.getElementById('library');
  libraryDiv.innerHTML = '';

  myLibrary.forEach(book => {
    const bookCard = document.createElement('div');
    bookCard.classList.add('book');
    bookCard.setAttribute('data-id', book.id);

    bookCard.innerHTML = `
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Pages:</strong> ${book.pages}</p>
      <p><strong>Status:</strong> ${book.read ? "✅ Read" : "❌ Not Read"}</p>
      <button class="toggleBtn">Toggle Read</button>
      <button class="removeBtn">Remove</button>
    `;

    // Attach event listeners
    bookCard.querySelector('.removeBtn').addEventListener('click', () => removeBook(book.id));
    bookCard.querySelector('.toggleBtn').addEventListener('click', () => toggleReadStatus(book.id));

    libraryDiv.appendChild(bookCard);
  });
}

// Dialog and form handling
const dialog = document.getElementById('bookDialog');
const newBookBtn = document.getElementById('newBookBtn');
const closeDialog = document.getElementById('closeDialog');
const bookForm = document.getElementById('bookForm');

newBookBtn.addEventListener('click', () => dialog.showModal());
closeDialog.addEventListener('click', () => dialog.close());

bookForm.addEventListener('submit', (e) => {
  e.preventDefault(); // prevent page reload
  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const pages = document.getElementById('pages').value;
  const read = document.getElementById('read').checked;

  addBookToLibrary(title, author, pages, read);
  bookForm.reset();
  dialog.close();
});

// Add sample data
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, true);
addBookToLibrary("1984", "George Orwell", 328, false);
