const myLibrary = [];

function Book(title, author, numberOfPages, read) {
    if (!new.target) {
        throw new Error("You must use the 'new' operator to call the constructor");
    }
    this.title = title;
    this.author = author;
    this.numberOfPages = numberOfPages;
    this.read = read;
    this.id = crypto.randomUUID();
}

Book.prototype.toggleRead = function() {
    this.read = !this.read;
};

function addBookToLibrary(title, author, numberOfPages, read) {
    const book = new Book(title, author, numberOfPages, read);
    myLibrary.push(book);
}

function displayBooks() {} //To-do

function removeBook() {} //To-do