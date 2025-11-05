// Select DOM elements
const searchInput = document.querySelector(".search-box input");
const searchIcon = document.querySelector(".search-box .material-icons:first-child");

// Detect "Enter" key
searchInput.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        handleSearch();
    }
});

// Click search icon to search
searchIcon.addEventListener("click", handleSearch);

function handleSearch() {
    let query = searchInput.value.trim();

    if (!query) return;

    // If it's already a URL, open it
    if (isURL(query)) {
        // Add protocol if missing
        if (!query.startsWith("http")) {
            query = `https://${query}`;
        }
        window.location.href = query;
        return;
    }

    // Otherwise search Google
    const googleURL = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    window.location.href = googleURL;
}

/* URL validation helper */
function isURL(text) {
    // Basic URL test: has a dot & no spaces
    const urlPattern = /^[^\s]+\.[^\s]+$/;
    return urlPattern.test(text);
}
