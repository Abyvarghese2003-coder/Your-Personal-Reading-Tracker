const loader = document.getElementById("loader");
const bookDetail = document.getElementById("book-detail");

const params = new URLSearchParams(window.location.search);
const bookId = params.get("id");

if (!bookId) {
  window.location.href = "index.html";
}

async function getBookDetails() {
  loader.classList.remove("d-none");
  try {
    const response = await fetch(`https://openlibrary.org/works/${bookId}.json`);
    if (!response.ok) {
      throw new Error("Book not found");
    }
    const data = await response.json();
    displayBooks(data);
  } catch (error) {
    bookDetail.innerHTML = `<p class="text-danger text-center">${error.message}</p>`;
  } finally {
    loader.classList.add("d-none");
  }
}

function displayBooks(data) {
  const title = data.title || "Untitled";
  const description = data.description?.value || data.description || "No description available";
  const coverUrl = data.covers?.[0]
    ? `https://covers.openlibrary.org/b/id/${data.covers[0]}-L.jpg`
    : "No_Cover.jpg";

  const isSaved = getBooks().some((book) => book.id === bookId);

  bookDetail.innerHTML = `
    <div class="card p-4 shadow-sm">
      <div class="row g-4">
        <div class="col-md-4 text-center">
          <img src="${coverUrl}" alt="${title}" class="img-fluid rounded" style="max-height: 350px;">
        </div>
        <div class="col-md-8">
          <h3>${title}</h3>
          <p class="text-muted mt-3">${description}</p>
          <button id="save-btn" class="btn ${isSaved ? "btn-outline-danger" : "btn-primary"} mt-3">
            ${isSaved ? "Remove from Shelf" : "+ Add to Shelf"}
          </button>
        </div>
      </div>
    </div>
  `;

  const saveBtn = document.getElementById("save-btn");
  saveBtn.addEventListener("click", () => {
    const currentlySaved = getBooks().some((book) => book.id === bookId);

    if (currentlySaved) {
      // Remove from localStorage
      if(confirm("remove this book from your shelf")){
         deleteBook(bookId);
      saveBtn.textContent = "+ Add to Shelf";
      saveBtn.classList.replace("btn-outline-danger", "btn-primary");
      }
     
    } else {
      // Save to localStorage
      const bookToSave = {
        id: bookId,
        title: title,
        author: "Unknown Author",
        coverUrl: coverUrl,
        totalPages: 200,
        pagesRead: 0,
        status: "Want to Read",
        rating: 0,
        notes: ""
      };

      if (addBook(bookToSave)) {
        saveBtn.textContent = "Remove from Shelf";
        saveBtn.classList.replace("btn-primary", "btn-outline-danger");
      }
    }
  });
}

getBookDetails();