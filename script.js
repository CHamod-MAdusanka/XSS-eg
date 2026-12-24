const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchStatus = document.getElementById("searchStatus");

const reviewForm = document.getElementById("reviewForm");
const reviewerName = document.getElementById("reviewerName");
const reviewText = document.getElementById("reviewText");
const reviewList = document.getElementById("reviewList");

// 1. Search bar (reflects ?q= directly into innerHTML)
function showSearchResult(query) {
    if (!query) {
        searchStatus.hidden = true;
        searchStatus.innerHTML = "";
        return;
    }
    searchStatus.hidden = false;
    searchStatus.innerHTML = `Showing travel results for: <strong>${query}</strong>`;
}

const params = new URLSearchParams(window.location.search);
const initialQuery = params.get("q");
if (initialQuery !== null) {
    searchInput.value = initialQuery;
    showSearchResult(initialQuery);
}

searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    const nextUrl = query ? `?q=${encodeURIComponent(query)}` : window.location.pathname;
    window.history.replaceState({}, "", nextUrl);
    showSearchResult(query);
});

// 2. Traveler reviews (inserts user input directly into innerHTML)
reviewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = reviewerName.value.trim();
    const comment = reviewText.value.trim();
    if (!name || !comment) return;

    const card = document.createElement("article");
    card.className = "review-card";
    card.innerHTML = `<strong>${name}</strong><p>${comment}</p>`;
    reviewList.prepend(card);

    reviewForm.reset();
});