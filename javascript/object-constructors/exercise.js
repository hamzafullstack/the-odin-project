// exercise solutions 
function Book(title, auther, pages, status) {
    this.title = title;
    this.auther = auther;
    this.pages = pages;
    this.status = status;
    this.info = function() {
        console.log(`${this.title} by ${this.auther}, ${this.pages} pages, ${this.status}`);
    };
}
const book1 = new Book('White Nights', 'Fyodor Dostoevsky', '82', 'Read');
const book2 = new Book('Metamorphosis', 'Franz Kafka', '112', 'Not Read Yet');
const book3 = new Book('The Stranger', 'Albert Camus', '159', 'Read');
book1.info(); // White Nights by Fyodor Dostoevsky, 82 pages, Read
book2.info(); // Metamorphosis by Franz Kafka, 112 pages, Not Read Yet
book3.info(); // The Stranger by Albert Camus, 159 pages, Read