// Sample book data
const books = [
    { title: "The Alchemist", author: "Paulo Coelho", price: "₹399" },
    { title: "Atomic Habits", author: "James Clear", price: "₹499" },
    { title: "Harry Potter", author: "J.K. Rowling", price: "₹699" },
    { title: "The Psychology of Money", author: "Morgan Housel", price: "₹450" },
    { title: "Ikigai", author: "Héctor García", price: "₹299" },
    { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", price: "₹350" },
    { title: "Wings of Fire", author: "A.P.J. Abdul Kalam", price: "₹420" },
    { title: "Sapiens", author: "Yuval Noah Harari", price: "₹550" }
];


// Function to generate book cards
function displayBooks() {
    const container = document.getElementById("bookList");

    books.forEach((book) => {
        // Create a column div
        const col = document.createElement("div");
        col.className = "col-sm-6 col-md-4 col-lg-3";

        // Create a Bootstrap card
        col.innerHTML = `
            <div class="card shadow-sm h-100">
                <div class="card-body">
                    <h5 class="card-title">${book.title}</h5>
                    <p class="card-text text-muted">Author: ${book.author}</p>
                    <p class="fw-bold">${book.price}</p>
                    <button class="btn btn-primary w-100">Buy Now</button>
                </div>
            </div>
        `;

        container.appendChild(col);
    });
}

// Call function to display books
displayBooks();
