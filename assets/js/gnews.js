const API_KEY = "9f1c70bf3221b6e99df76b5ccb4d7c47"; 
const API_URL = `https://gnews.io/api/v4/top-headlines?category=general&lang=en&country=us&max=30&apikey=${API_KEY}`;

async function fetchNews() {
    const newsGrid = document.querySelector(".news-grid");

    try {
        const res = await fetch(API_URL);
        const data = await res.json();

        if (!data.articles || data.articles.length === 0) {
            newsGrid.innerHTML = "<p style='color:#fff;'>No news available at the moment.</p>";
            return;
        }

        newsGrid.innerHTML = ""; // clear previous content

        data.articles.forEach(article => {
            const { title, description, url, image } = article;

            const card = document.createElement("a");
            card.className = "news-card";
            card.href = url;
            card.target = "_blank";

            card.innerHTML = `
                <img src="${image || 'https://via.placeholder.com/400x250?text=No+Image'}" alt="">
                <div class="news-info">
                    <h4>${title}</h4>
                    <p>${description || "Click to read more..."} </p>
                </div>
            `;

            newsGrid.appendChild(card);
        });

    } catch (error) {
        console.error("Error fetching news:", error);
        newsGrid.innerHTML = "<p style='color:#fff;'>Failed to load news.</p>";
    }
}

// Run on load
document.addEventListener("DOMContentLoaded", fetchNews);
