const trendingContainer = document.getElementById("trending-movies");
const trendingPrev = document.getElementById("trendingprev");
const trendingNext = document.getElementById("trendingnext");
const releasedContainer = document.getElementById("released-movies");
const releasedPrev = document.getElementById("releasedprev");
const releasedNext = document.getElementById("releasednext");
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");


async function searchMovies() {
    const query = searchInput.value.trim();

    if (!query) {
        return;
    }

    try {
        const response = await fetch(
            `http://localhost:5000/api/movies/search?query=${encodeURIComponent(query)}`
        );

        if (!response.ok) {
            throw new Error("Failed to search movies");
        }

        const data = await response.json();

        console.log("Search results:", data);

    } catch (error) {
        console.error("Error searching movies:", error);
    }
}

searchButton.addEventListener("click", searchMovies);

// Trending Movies Scroll Button

trendingNext.addEventListener("click", () => {
    trendingContainer.scrollBy({
        left: 400,
        behavior: "smooth"
    });
});

trendingPrev.addEventListener("click", () => {
    trendingContainer.scrollBy({
        left: -400,
        behavior: "smooth"
    });
});

// Released Movies Scroll Button

releasedNext.addEventListener("click", () => {
    releasedContainer.scrollBy({
        left: 400,
        behavior: "smooth"
    });
});

releasedPrev.addEventListener("click", () => {
    releasedContainer.scrollBy({
        left: -400,
        behavior: "smooth"
    });
});


function createMovieCard(movie) {
    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
        <img
            src="https://image.tmdb.org/t/p/w500${movie.poster_path}"
            alt="${movie.title}"
        >
    <div class="card-info">
        <h5>${movie.title}</h5>

        <div class="card-details">
            <span class="rating">${movie.vote_average.toFixed(1)}</span>
            <br>
            <span class="release-date">
                ${movie.release_date?.slice(0, 4) || "N/A"}
            </span>
        </div>
    </div>
    `;

    return card;
}

//  Trending Movies API call

async function loadTrendingMovies() {
    try {
        const response = await fetch(
            "http://localhost:5000/api/movies/trending"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch trending movies");
        }
  
        const data = await response.json();

        data.results.forEach(movie => {
            const card = createMovieCard(movie);

            trendingContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading trending movies:", error);
    }
}

loadTrendingMovies();

// Released Movies API Call

async function loadReleasedMovies() {
    try {
        const response = await fetch(
            "http://localhost:5000/api/movies/now-playing"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch released movies");
        }

        const data = await response.json();

        data.results.forEach(movie => {
            const card = createMovieCard(movie);

            releasedContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading released movies:", error);
    }
}

loadReleasedMovies();