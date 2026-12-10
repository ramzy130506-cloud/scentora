console.log("Welcome to SCENTORA!");


// SEARCH AND CATEGORY FILTER

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const blogContainer = document.getElementById("blogContainer");
const emptyMessage = document.getElementById("emptyMessage");

if (searchInput && categoryFilter && blogContainer) {

    function filterArticles() {
        const searchValue = searchInput.value.toLowerCase().trim();
        const selectedCategory = categoryFilter.value;

        const articles = blogContainer.querySelectorAll(".article-card");

        let visibleCount = 0;

        articles.forEach(article => {
            const title = article.querySelector("h3").textContent.toLowerCase();
            const description = article.querySelector("p").textContent.toLowerCase();
            const category = article.dataset.category;

            const matchesSearch =
                title.includes(searchValue) ||
                description.includes(searchValue);

            const matchesCategory =
                selectedCategory === "all" ||
                selectedCategory === category;

            if (matchesSearch && matchesCategory) {
                article.style.display = "";
                visibleCount++;
            } else {
                article.style.display = "none";
            }
        });

        if (emptyMessage) {
            emptyMessage.hidden = visibleCount !== 0;
        }
    }

    searchInput.addEventListener("input", filterArticles);
    categoryFilter.addEventListener("change", filterArticles);

    // FILTER CATEGORY FROM HOMEPAGE URL

const urlParams = new URLSearchParams(window.location.search);
const categoryFromUrl = urlParams.get("category");

if (categoryFromUrl) {
    categoryFilter.value = categoryFromUrl;
    filterArticles();
}
}


// ARTICLE DATA

const articleData = {
    1: {
        category: "PERFUME GUIDE",
        date: "November 30, 2026",
        readTime: "5 Minute",
        title: "Getting to Know Different Fragrance Families",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=1000",
        paragraphs: [
            "Perfume is more than just a pleasant smell. Every fragrance has its own character and identity.",
            "Floral fragrances are inspired by flowers, while woody fragrances often feature warm and earthy notes. Fresh fragrances commonly provide a clean and refreshing impression.",
            "Understanding fragrance families can help you explore different scents and discover your personal preferences."
        ]
    },

    2: {
        category: "FRAGRANCE TIPS",
        date: "November 30, 2026",
        readTime: "5 Minute",
        title: "How to Make Your Perfume Last Longer",
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1000",
        paragraphs: [
            "Wearing perfume can be a simple way to express your personality.",
            "Applying fragrance to clean, moisturized skin can help improve the overall wearing experience. Proper storage away from excessive heat and direct sunlight is also important.",
            "Remember that every fragrance behaves differently depending on its ingredients and environment."
        ]
    },

    3: {
        category: "PERFUME REVIEW",
        date: "November 30, 2026",
        readTime: "5 Minute",
        title: "Exploring the World of Modern Perfumes",
        image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=1000",
        paragraphs: [
            "Modern perfumes offer a wide variety of fragrance styles and creative combinations.",
            "Some fragrances focus on fresh and light impressions, while others explore deeper woody, spicy, or sweet characteristics.",
            "Choosing a perfume is a personal experience. Explore different fragrance profiles to find one that suits your preferences."
        ]
    },

    4: {
        category: "FRESH & CITRUS",
        date: "November 30, 2026",
        readTime: "5 Minute",
        title: "Fresh Scents for Everyday",
        image: "https://imperian.co.uk/cdn/shop/files/fresh-as-citrus-perfume-100ml-edp-fragrance-world-3-100290771.jpg?v=1713047855&width=493",
        paragraphs: [
            "Fresh fragrances are often associated with clean, light, and refreshing impressions.",
            "Many fresh fragrances feature citrus, aquatic, or green notes that create a bright scent character.",
            "These fragrance styles can be interesting to explore for people who enjoy lighter scent profiles."
        ]
    },

    5: {
        category: "WOODY & WARM",
        date: "November 30, 2026",
        readTime: "5 Minute",
        title: "Exploring Warm Fragrances",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS150XyuR5qGaGWjDt9VuulFCNlrDy0ojhLz7Q5cBsMmw&s=10",
        paragraphs: [
            "Woody fragrances are known for their earthy and warm scent characteristics.",
            "Ingredients inspired by woods, resins, and spices can create different fragrance impressions, from soft and subtle to rich and deep.",
            "Exploring woody scents is a way to discover fragrances with a warm and distinctive character."
        ]
    },

    6: {
        category: "FLORAL & SOFT",
        date: "November 30, 2026",
        readTime: "5 Minute",
        title: "The Beauty of Floral Perfumes",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCVqjMoS-3lC0lDn2a3yYDEt4nlu8xUV9NKCSrom64bw&s=10",
        paragraphs: [
            "Floral fragrances are inspired by the aromas of flowers and offer a wide range of scent characteristics.",
            "Some floral perfumes feel fresh and light, while others have a richer and warmer impression.",
            "The floral fragrance family offers many different styles to explore based on personal preferences."
        ]
    }

};


// DISPLAY ARTICLE DETAIL

const articleContent = document.getElementById("articleContent");

if (articleContent) {

    const urlParams = new URLSearchParams(window.location.search);
    const articleId = urlParams.get("id");

    const article = articleData[articleId];

    if (article) {
        articleContent.innerHTML = `
            <article class="detail-content">

                <div class="detail-meta">
                    <span>${article.category}</span>
                    <span>${article.date}</span>
                    <span>${article.readTime}</span>
                </div>

                <h1>${article.title}</h1>

                <img src="${article.image}" alt="${article.title}">

                <div class="detail-paragraphs">
                    ${article.paragraphs.map(paragraph =>
                        `<p>${paragraph}</p>`
                    ).join("")}
                </div>

            </article>
        `;

        document.title = article.title + " - SCENTORA";

    } else {
        articleContent.innerHTML = `
            <h2>Article Not Found</h2>
            <p>The article you are looking for is unavailable.</p>
        `;
    }
}



const contactForm = document.getElementById("contactForm");

console.log("Contact form ditemukan:", contactForm);

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        console.log("Tombol Send Message berhasil diklik!");

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        if (!name || !email || !subject || !message) {
            formMessage.textContent = "Please complete all fields.";
            return;
        }

        formMessage.textContent =
            "Thank you, " + name +
            "! Your form has been validated successfully.";

        contactForm.reset();
    });
}




/* ==============================
   COMMENT FEATURE WITH LOCAL STORAGE
============================== */

const commentForm = document.getElementById("commentForm");

if (commentForm) {
    const commentList = document.getElementById("commentList");
    const commentName = document.getElementById("commentName");
    const commentText = document.getElementById("commentText");

    // Memastikan elemen komentar tersedia
    if (commentList && commentName && commentText) {

        // Mengambil ID artikel dari URL
        const urlParams = new URLSearchParams(window.location.search);
        const articleId = urlParams.get("id");

        // Membuat nama penyimpanan berdasarkan ID artikel
        const storageKey = "scentora-comments-" + articleId;

        // Mengambil komentar dari Local Storage
        function getComments() {
            try {
                const savedComments = localStorage.getItem(storageKey);
                const comments = JSON.parse(savedComments || "[]");

                return Array.isArray(comments) ? comments : [];

            } catch (error) {
                console.error("Gagal membaca komentar:", error);
                return [];
            }
        }

        // Menampilkan komentar
        function displayComments() {
            const comments = getComments();

            commentList.innerHTML = "<h3>Comments</h3>";

            if (comments.length === 0) {
                const emptyText = document.createElement("p");
                emptyText.textContent = "No comments yet. Be the first!";
                commentList.appendChild(emptyText);
                return;
            }

            comments.forEach(function(item) {
                const commentItem = document.createElement("div");
                commentItem.classList.add("comment-item");

                const name = document.createElement("h4");
                name.textContent = item.name;

                const message = document.createElement("p");
                message.textContent = item.comment;

                commentItem.appendChild(name);
                commentItem.appendChild(message);

                commentList.appendChild(commentItem);
            });
        }

        // Mengirim komentar
        commentForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const name = commentName.value.trim();
            const comment = commentText.value.trim();

            if (!name || !comment) {
                alert("Please complete all fields!");
                return;
            }

            const comments = getComments();

            comments.push({
                name: name,
                comment: comment
            });

            // Menyimpan komentar ke Local Storage
            try {
                localStorage.setItem(
                    storageKey,
                    JSON.stringify(comments)
                );

                commentForm.reset();
                displayComments();

            } catch (error) {
                console.error("Gagal menyimpan komentar:", error);
                alert("Komentar gagal disimpan. Silakan coba lagi.");
            }
        });

        // Menampilkan komentar saat halaman dibuka
        displayComments();
    }
}
