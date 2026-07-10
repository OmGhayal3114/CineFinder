const API_KEY = "99c4f5e827fea877623db6726f38b8ba";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

const moviesGrid = document.querySelector(".movies-grid");
const searchForm = document.querySelector(".searchbar");
const searchInput = document.querySelector(".searchName");
const sectionTitle = document.getElementById("section-title");

async function getMovies(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    if (data.results && data.results.length > 0) {
      displayMovies(data.results);
    } else
      moviesGrid.innerHTML = `<p class="no-results">No movies found. Try another search!</p>`;
  } catch (e) {
    console.error("Error fetching data:", e);
    moviesGrid.innerHTML = `<p class="error">Something went wrong. Please try again later.</p>`;
  }
}
function displayMovies(movies) {
  moviesGrid.innerHTML = "";
  movies.forEach((movie) => {
    const posterPath = movie.poster_path
      ? `${IMG_URL}${movie.poster_path}`
      : "https://via.placeholder.com/500x750?text=No+Poster";

    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");
    movieCard.innerHTML = `
            <img src="${posterPath}" alt="${movie.title}">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <span class="rating">⭐ ${movie.vote_average.toFixed(1)}</span>
            </div>
        `;
    movieCard.addEventListener("click", () => showMovieDetails(movie));

    moviesGrid.appendChild(movieCard);
  });
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const searchTerm = searchInput.value.trim();

  if (searchTerm) {
    sectionTitle.textContent = `Search Results for "${searchTerm}"`;
    getMovies(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${searchTerm}`,
    );
  }
});
function showMovieDetails(movie) {
  const movieModal = document.getElementById("movie-modal");
  const modalDetails = document.getElementById("modal-details");
  const closeModalBtn = document.getElementById("close-modal");

  movieModal.classList.remove("hidden");

  modalDetails.innerHTML = `
        <h2 style="color: #ffffff; margin-bottom: 10px;">${movie.title}</h2>
        <p style="color: #00adb5; font-weight: bold; margin-bottom: 15px;">⭐ ${movie.vote_average.toFixed(1)}</p>
        <h3 style="color: #eeeeee; margin-bottom: 5px;">Overview</h3>
        <p style="color: #cbd5e1; line-height: 1.6;">${movie.overview || "No plot summary available."}</p>
    `;

  closeModalBtn.onclick = () => {
    movieModal.classList.add("hidden");
  };

  window.onclick = (e) => {
    if (e.target === movieModal) {
      movieModal.classList.add("hidden");
    }
  };
}
function filterLanguage(langCode) {
  if (langCode === "hi") {
    sectionTitle.textContent = "Trending Bollywood Movies";
  } else if (langCode === "mr") {
    sectionTitle.textContent = "Marathi Cinema";
  } else if (langCode === "te|ta|ml|kn") {
    sectionTitle.textContent = "South Indian Blockbusters";
  } else if (langCode === "en") {
    sectionTitle.textContent = "Trending Hollywood Movies";
  } else {
    sectionTitle.textContent = "All Indian Regional Cinema";
  }

  getMovies(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&sort_by=popularity.desc&include_adult=false&with_original_language=${langCode}`,
  );
}
getMovies(
  `${BASE_URL}/discover/movie?api_key=${API_KEY}&sort_by=popularity.desc&include_adult=false&with_original_language=hte|ta|ml`,
);
