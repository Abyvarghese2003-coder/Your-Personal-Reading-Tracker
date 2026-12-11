const searchform=document.getElementById("search-form")
const searchInput=document.getElementById("search-input")
const loader=document.getElementById("loader")
const resultsGrid=document.getElementById("results-grid")

let currentbook=[]

async function fetchBooks(query)
{
    loader.classList.remove("d-none")
    resultsGrid.innerHTML=""
    try
    {
        const response=await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=12`)
        if(!response.ok)
        {
            throw new Error("Failed to fetch Book from Open library")
        }
        const data=await response.json()
        currentbook=data.docs
        renderBooks(currentbook)
    }catch(error)
        {
            resultsGrid.innerHTML=
            `
          <div class="col-12 text-center text-danger my-4">
            <p>${error.message} Please try again.</p>
         </div>
            `
        }finally
        {
            loader.classList.add("d-none")
        }
}
function renderBooks(docs)
{
    if(docs.length===0)
    {
        resultsGrid.innerHTML = `
      <div class="col-12 text-center text-muted my-4">
        <p>No books found. Try a different search term.</p>
      </div>
    `;
    
    return;
    }
    const savedBooks=getBooks()

    resultsGrid.innerHTML=docs.map((doc,index)=>{
        const cleanID=doc.key.replace("/works/","")
        const title=doc.title ||"Untitled"
        const author=doc.author_name?.[0] ||"Unknown Author"
        const coverUrl=doc.cover_i?`https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
        : "https://placehold.co/200x300?text=No+Cover";
        const  isSaved=savedBooks.some((saved)=>saved.id === cleanID)
        return `
        <div class="col-sm-6 col-md-4 col-lg-3">
          <div class="card h-100 shadow-sm">
            <a href="details.html?id=${cleanID}">
              <img
                src="${coverUrl}"
                class="card-img-top"
                alt="${title}"
                style="height: 260px; object-fit: cover;"
              />
            </a>
            <div class="card-body d-flex flex-column">
              <h6 class="card-title mb-1">
                <a href="details.html?id=${cleanID}" class="text-decoration-none text-dark">
                  ${title}
                </a>
              </h6>
              <p class="card-text text-muted small mb-3">${author}</p>
              <button
                class="btn btn-sm ${isSaved ? "btn-danger" : "btn-outline-primary"} mt-auto add-btn"
                data-index="${index}"
               
              >
                ${isSaved ? "Remove from Shelf" : "+ Add to Shelf"}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");    
}

//Search from submition handling
searchform.addEventListener("submit",(e)=>{
    e.preventDefault()
    const query=searchInput.value.trim()
    if(query)
    {
        fetchBooks(query)
    }
})

// loading inital books
document.addEventListener("DOMContentLoaded",()=>{
    fetchBooks("Javascript")
})

// creating localstorage and saving to it
resultsGrid.addEventListener("click", (e) => {
  if (!e.target.classList.contains("add-btn")) return;

  const index = e.target.getAttribute("data-index");
  const doc = currentbook[index];
  const cleanID = doc.key.replace("/works/", "");

  // Check if the book is already in localStorage
  const isSaved = getBooks().some((saved) => saved.id === cleanID);

  if (isSaved) {
    // 1. Warn first, then remove
    if (confirm("Remove this book from your shelf?")) {
      deleteBook(cleanID);
      e.target.textContent = "+ Add to Shelf";
      e.target.classList.replace("btn-outline-danger", "btn-outline-primary");
    }
  } else {
    // 2. Save new book
    const bookToSave = {
      id: cleanID,
      title: doc.title || "Untitled",
      author: doc.author_name?.[0] || "Unknown Author",
      coverUrl: doc.cover_i
        ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
        : "No_Cover.jpg",
      totalPages: doc.number_of_pages_median || 200,
      pagesRead: 0,
      status: "Want to Read",
      rating: 0,
      notes: ""
    };

    if (addBook(bookToSave)) {
      e.target.textContent = "Remove from Shelf";
      e.target.classList.replace("btn-outline-primary", "btn-outline-danger");
    }
  }
});