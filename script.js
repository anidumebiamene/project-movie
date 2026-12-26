const API_KEY = 'f44b7c2a';

const searchForm = document.querySelector('#searchForm');

const searchInput = document.querySelector('#searchInput');

const moviesGrid = document.querySelector('#moviesGrid');

const resultsInfo = document.querySelector('#resultsInfo');

const sortSelect = document.querySelector('#sortSelect');

let currentMovies = [];


searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const searchTerm = searchInput.value.trim();
  if (searchTerm) {
    main(searchTerm);
  }

})

async function main(searchTerm) {
  
  moviesGrid.innerHTML = Array(6).fill(`
  <div class="movie-card--skeleton">
    <div class="movie-card__img--skeleton"></div>
    <div class="movie-card__title--skeleton"></div>
    <div class="movie-card__year--skeleton"></div>
  </div>
`).join('');
  
   document.body.classList += ' movies__loading'
  await new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });
   document.body.classList.remove('movies__loading')

  const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`);
  const amamive = await res.json();

  if (amamive.Response === 'True') {
    currentMovies = amamive.Search;
    resultsInfo.textContent = `Showing: ${searchTerm}`;
    sortSelect.value = 'default';
    displayMovies(currentMovies);
  } else {
    resultsInfo.textContent = `Showing: ${searchTerm}`;
    moviesGrid.innerHTML = '<p>Sorry, there are no results for this search.</p>';
    currentMovies = [];
  }
}

function displayMovies(movies) {
  const movieResults = movies.map((movie) => {
    const poster = movie.Poster 
    return `
    <div class="movie-card">
          <img
            class="movie-card__img"
            src="${poster}"
          />
          <h2 class="movie-card__title">${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p>
        </div>
        `;
      }).join('');

      moviesGrid.innerHTML = movieResults
}

sortSelect.addEventListener('change', (event) => {
  sortMovies(event.target.value);
});

function sortMovies(type) {
  let sortedMovies = [...currentMovies];

  if (type === 'a-z') {
    sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
  } else if (type === 'z-a') {
    sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
  } else if (type === 'newest') {
    sortedMovies.sort((a, b) => Number(b.Year) - Number(a.Year));
  } else if (type === 'oldest') {
    sortedMovies.sort((a, b) => Number(a.Year) - Number(b.Year));
  }

  displayMovies(sortedMovies);
}
