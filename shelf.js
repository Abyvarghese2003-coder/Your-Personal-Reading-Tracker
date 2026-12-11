const shelfGrid=document.getElementById("shelf-grid")
const filterGroup=document.getElementById("filter-group")
let currentFilter="All"

function renderShelf()
{
    const books=getBooks()
    const filteredBooks=currentFilter=="All"?books:books.filter((book)=>book.status ==currentFilter)

if(filteredBooks.length==0)
{
    shelfGrid.innerHTML=
    `
    <div class="col-12 text-center text-muted my-5">
        <p class="mb-3">No books found in "${currentFilter}".</p>
        <a href="index.html" class="btn btn-primary btn-sm me-2">Discover Books</a>
        <a href="add.html" class="btn btn-outline-primary btn-sm">+ Add Manually</a>
      </div>
    `;
    return;
}
shelfGrid.innerHTML = filteredBooks.map((book)=>{
    const coverUrl=book.coverUrl ||"No_Cover.jpg"
    const progress=book.totalPages>0?Math.min(100, Math.round((book.pagesRead / book.totalPages) * 100)) : 0;
    let badgeClass = "bg-secondary";
      if (book.status === "Reading") badgeClass = "bg-warning text-dark";
      if (book.status === "Completed") badgeClass = "bg-success";
      return `
        <div class="col-sm-6 col-md-4 col-lg-3">
          <div class="card h-100 shadow-sm">
            <img
              src="${coverUrl}"
              class="card-img-top bg-light p-2"
              alt="${book.title}"
              style="height: 240px; object-fit: contain;"
            />
            <div class="card-body d-flex flex-column">
              <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
                <h6 class="card-title mb-0">${book.title}</h6>
                <span class="badge ${badgeClass}">${book.status}</span>
              </div>
              <p class="card-text text-muted small mb-2">${book.author}</p>

              <div class="mt-auto">
                <div class="d-flex justify-content-between small text-muted mb-1">
                  <span>Progress</span>
                  <span>${book.pagesRead} / ${book.totalPages} pages (${progress}%)</span>
                </div>
                <div class="progress mb-3" style="height: 8px;">
                  <div
                    class="progress-bar"
                    role="progressbar"
                    style="width: ${progress}%;"
                    aria-valuenow="${progress}"
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>

                <div class="d-flex gap-2">
                  <a href="add.html?id=${book.id}" class="btn btn-sm btn-outline-primary w-50">Edit</a>
                  <button class="btn btn-sm btn-outline-danger w-50 delete-btn" data-id="${book.id}">Remove</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      
}).join("");}
// Handle status filter buttons
filterGroup.addEventListener("click", (e) => {
  const status = e.target.getAttribute("data-status");
  if (!status) return;

  currentFilter = status;

  filterGroup.querySelectorAll("button").forEach((btn) => {
    btn.classList.remove("btn-primary", "active");
    btn.classList.add("btn-outline-primary");
  });

  e.target.classList.remove("btn-outline-primary");
  e.target.classList.add("btn-primary", "active");

  renderShelf();
});

shelfGrid.addEventListener("click", (e) => {
  if (!e.target.classList.contains("delete-btn")) return;

  const id = e.target.getAttribute("data-id");
  if (confirm("Remove this book from your shelf?")) {
    deleteBook(id);
    renderShelf();
  }
});


renderShelf();