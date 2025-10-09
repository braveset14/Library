const myLibrary=[];
 class Book{
    constructor(title,author,pages,read){ 
    this.title=title;
    this.author=author;
    this.pages=pages;
    this.read=read;
    this.info=function(){
        return(this.author+this.title+this.pages+this.read);
    }
    this.id=crypto.randomUUID();
}
}
function addBookToLibrary(title,author,pages,read){
    const book=new Book(title,author,pages,read);
    myLibrary.push(book);
    return book;
}
function displayBook(){
   const body=document.getElementById("book-body");
   body.innerHTML='';

   myLibrary.forEach(book=>{
    const row=document.createElement('tr');
    row.innerHTML=`
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.pages}</td>
            <td>${book.read ? '✅ Read' : '❌ Not Read'}</td>
            <td>
                <button onclick="toggleReadStatus('${book.id}')">
                    ${book.read ? 'Mark Unread' : 'Mark Read'}
                </button>
                <button onclick="removeBook('${book.id}')">Delete</button>
            </td>
        `;
        body.appendChild(row);
  
   });
   addButtonEventListners();
}
function addButtonEventListners(){
    document.querySelectorAll('.toggle-btn').forEach(button=>{
        button.addEventListener('click',function(){
            const bookId =this.getAttribute('data-id');
            toggleReadStatus(bookId);
        });
    });
    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', function() {
            const bookId = this.getAttribute('data-id');
            removeBook(bookId);
        });
    });
}
function toggleReadStatus(bookId) {
    const book = myLibrary.find(book => book.id === bookId);
    if (book) {
        book.read = !book.read;
        displayBook(); // Refresh the display
    }
}

function removeBook(bookId) {
    const bookIndex = myLibrary.findIndex(book => book.id === bookId);
    if (bookIndex !== -1) {
        myLibrary.splice(bookIndex, 1);
        displayBook(); // Refresh the display
    }
}
function bookAdder(){
    const title= prompt('Enter the title of your book.');
    const author=prompt('Enter the author of your book');
    const pages=prompt('Enter the number of pages of your book');
    const read=confirm('Have you read this book?');
    addBookToLibrary(title,author,pages,read);
    displayBook();
}
