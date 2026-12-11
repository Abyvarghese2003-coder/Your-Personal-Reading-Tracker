const STORAGE_KEY="myBooks"
function getBooks()
{
    const data=localStorage.getItem(STORAGE_KEY)
    return data? JSON.parse(data):[]
}
function getBooksId(id)
{
    const books=getBooks()
    return books.find((books)=>books.id==id)
}
function addBook(newBook)
{
    const books=getBooks()

    const alreadyExists=books.some((book=>book.id===newBook.id))
    if(alreadyExists)
    {
        return false
    }
    books.push(newBook)
    localStorage.setItem(STORAGE_KEY,JSON.stringify(books))
    return true
}
function updateBooks(updatedBook)
{
    const books=getBooks()
    const updatedList=books.map((book)=>book.id==updatedBook.id?updatedBook:book)
    localStorage.setItem(STORAGE_KEY,JSON.stringify(updatedList))
}


function deleteBook(id)
{
    const books=getBooks()
    const remainingBook=books.filter((book)=>book.id!==id)
    localStorage.setItem(STORAGE_KEY,JSON.stringify(remainingBook))
}