const bookForm = document.getElementById("book-form");
const params = new URLSearchParams(window.location.search);
const editId = params.get("id");

// 1. Pre-fill form if editing
if (editId) {
  const existingBook = getBooksId(editId);

  if (existingBook) {
    document.getElementById("form-title").textContent = "Edit Book";
    document.getElementById("submit-btn").textContent = "Update Book";

    document.getElementById("title").value = existingBook.title;
    document.getElementById("author").value = existingBook.author;
    document.getElementById("total-pages").value = existingBook.totalPages;
    document.getElementById("pages-read").value = existingBook.pagesRead;
    document.getElementById("status").value = existingBook.status;
    document.getElementById("cover-url").value =
      existingBook.coverUrl === "No_Cover.jpg" ? "" : existingBook.coverUrl;
  }
}

// 2. Save or update on submit
bookForm.addEventListener("submit", (e) => {
  e.preventDefault();

const totalPages = Number(document.getElementById("total-pages").value);
  let pagesRead = Number(document.getElementById("pages-read").value);
  let status = document.getElementById("status").value;

  // Stop submit if pages read is higher than total pages
  if (pagesRead > totalPages) {
    alert("Pages read cannot be greater than total pages!");
    return;
  }

  // Keep status and page count synchronized
  if (pagesRead === totalPages) {
    status = "Completed";
  } else if (status === "Completed") {
    pagesRead = totalPages;
  } else if (pagesRead > 0 && status === "Want to Read") {
    status = "Reading";
  }

  const bookData = {
    id: editId ? editId : Date.now().toString(),
    title: document.getElementById("title").value.trim(),
    author: document.getElementById("author").value.trim(),
    totalPages: totalPages,
    pagesRead: pagesRead,
    status: status,
    coverUrl: document.getElementById("cover-url").value.trim() || "No_Cover.jpg",
    rating: 0,
    notes: ""
  };
  if (editId) {
    updateBooks(bookData);
  } else {
    addBook(bookData);
  }

  window.location.href = "shelf.html";
});