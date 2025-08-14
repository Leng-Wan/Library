let cards = document.querySelector(".cards")
let add = document.querySelector(".add")
let close_form = document.querySelector(".close-form")
let book_form = document.querySelector("#book-form")
let h1 = document.querySelector("h1")
let title = document.querySelector("#title")
let author = document.querySelector("#author")
let genres = document.querySelector("#genres")
let publication_date = document.querySelector("#publication_date")
let pages = document.querySelector("#pages")
let read = document.querySelector("#read")
let myLibrary = []
let editingId = null

function Book(title,author, genres,publication_date, pages, read) //constructor
{
    if(!new.target)
    {
        throw Error("Must use new keyword..")
    }
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.genres = genres;
    this.publication_date = publication_date;
    this.pages = pages;
    this.read = read;
}

function addBookToLibrary(title, author,genres, publication_date, pages,read)
{
    //take argument, create abook from that, store a new book obj into an array
    let book = new Book(title,author, genres, publication_date, pages,read)
    myLibrary.push(book)
    return book;
}

const createdBooks = [
  ["The Hobbit","J.R.R. Tolkien","Fantasy","1937-01-01",310,"Read"],
  ["1984","George Orwell","Dystopian","1949-01-01",328,"Not Yet"],
  ["Pride and Prejudice","Jane Austen","Romance","1813-01-01",279,"Read"],
  ["To Kill a Mockingbird","Harper Lee","Fiction","1960-01-01",336,"Not Yet"],
  ["The Great Gatsby","F. Scott Fitzgerald","Classic","1925-01-01",200,"Read"],
  ["The Catcher in the Rye","J.D. Salinger","Coming-of-age","1951-01-01",277,"Read"],
  ["The Name of the Wind","Patrick Rothfuss","Fantasy","2007-01-01",662,"Read"],
  ["Sapiens","Yuval Noah Harari","Non-fiction","2011-01-01",498,"Read"],
  ["Atomic Habits","James Clear","Self-help","2018-01-01",320,"Read"],
  ["Clean Code","Robert C. Martin","Programming","2008-01-01",464,"Read"],
].map(([t,a,g,pub,p,r]) => addBookToLibrary(t,a,g,pub,p,r));


function renderAllBooks(list)
{
   
    list.forEach(item =>
    {
    let card = document.createElement("div")
    card.className = "card"
    card.dataset.id = item.id;

    let titleLabel = document.createElement("span")
    let title = document.createElement("p")
    titleLabel.classList.add("card-label")
    titleLabel.textContent = "Title: "
    title.append(titleLabel,item.title)
    
    
    let authorLabel = document.createElement("span")
    let author = document.createElement("p")
    authorLabel.classList.add("card-label")
    authorLabel.textContent = "Author: "
    author.append(authorLabel,item.author);

    let genresLabel = document.createElement("span")
    let genres = document.createElement("p")
    genresLabel.classList.add("card-label")
    genresLabel.textContent = "Genres: "
    genres.append(genresLabel, item.genres)

    let pd = document.createElement("p")
    let pdLabel = document.createElement("span")
    pdLabel.classList.add("card-label")
    pdLabel.textContent = "Publication Date: "
    pd.append(pdLabel, item.publication_date)

    let pages = document.createElement("p")
    let pagesLabel = document.createElement("span")
    pagesLabel.classList.add("card-label")
    pagesLabel.textContent = "Pages: "
    pages.append(pagesLabel, item.pages)

    let readP = document.createElement("p")
    let readLabel = document.createElement("span")
    readLabel.classList.add("card-label")
    readLabel.textContent = "Read: "
    readP.append(readLabel,item.read)

    //appending edit and delete buttons
    let edit_delete_btn = document.createElement("div")
    edit_delete_btn.classList.add("edit_delete_btn")


    let editBtn = document.createElement("button")
    editBtn.classList.add("editBtn")
    editBtn.textContent = "Edit"

    let delBtn = document.createElement("button")
    delBtn.classList.add("delBtn")
    delBtn.textContent = "Delete"

    edit_delete_btn.append(editBtn,delBtn)

    card.append(title,author,genres,pd,pages,readP,edit_delete_btn)
    cards.appendChild(card)

}
)
}


renderAllBooks(myLibrary)

//getting data from input fields
function inputBookData()
{
    let title_name = title.value;
    let author_name = author.value;
    let genres_type = genres.value;
    let released_date = publication_date.value;
    let num_of_pages = pages.value;
    let reading_status = read.value;

    addBookToLibrary(title_name,author_name,genres_type,released_date,num_of_pages,reading_status)

    cards.innerHTML = ""
    renderAllBooks(myLibrary)
}

cards.addEventListener("click", (e) =>
{
    let btn = e.target.closest("button")
    if(!btn)
        return;

    let cardEl = e.target.closest(".card")
    if(!cardEl)
        return;

    const id = cardEl.dataset.id;
    if(btn.classList.contains("editBtn"))
    {
        let book = myLibrary.find(b => b.id === id)
        if(!book)
            return 

        title.value = book.title
        author.value = book.author
        genres.value = book.genres
        publication_date.value = book.publication_date
        pages.value = book.pages
        read.value = book.read

        editingId = id
        h1.classList.add("hidden");
        cards.classList.add("hidden");
        add.classList.add("hidden");
        close_form.classList.remove("hidden");
        book_form.classList.remove("hidden");
    }

    if(btn.classList.contains("delBtn"))
    {
       const idx = myLibrary.findIndex(b => b.id == id)
       if(idx !== -1)
       {
        myLibrary.splice(idx,1)
       }
       cards.innerHTML=""
       renderAllBooks(myLibrary)
    }
})
 book_form.addEventListener("submit", function(event)
{
    event.preventDefault()
     if(editingId)
        {
            const idx = myLibrary.findIndex(b => b.id === editingId)
            if(idx !== -1)
            {
                myLibrary[idx].title = title.value.trim()
                myLibrary[idx].author = author.value.trim()
                myLibrary[idx].genres = genres.value.trim()
                myLibrary[idx].publication_date = publication_date.value
                myLibrary[idx].pages= parseInt(pages.value,10) || 0
                myLibrary[idx].read = read.value 
            }
        editingId = null
        cards.innerHTML = "";
        renderAllBooks(myLibrary);
          
        }

        else 
        {
            inputBookData()
        }

    book_form.reset()
    h1.classList.remove("hidden")
    cards.classList.remove("hidden")
    add.classList.remove("hidden")
    close_form.classList.add("hidden")
    book_form.classList.add("hidden")
})

add.addEventListener("click", function()
{
    h1.classList.add("hidden");
    cards.classList.add("hidden")
    add.classList.add("hidden")
    close_form.classList.remove("hidden")
    book_form.classList.remove("hidden")
})

close_form.addEventListener("click",() =>
{
    h1.classList.remove("hidden")
    cards.classList.remove("hidden")
    add.classList.remove("hidden")
    close_form.classList.add("hidden")
    book_form.classList.add("hidden")
}
)