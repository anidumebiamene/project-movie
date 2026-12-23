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
    fetchMovies(searchTerm);
  }

})