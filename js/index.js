
const elResult = document.querySelector('.result');
const elList = document.querySelector('.list');
const elGenre = document.querySelector('.genre');
const elSearch = document.querySelector('.search');
const elSavedList = document.querySelector('.saved-list');
const elEmpty = document.querySelector('.empty');

// Movies count
elResult.textContent = films.length;

// LocalStorage
let savedMovies = JSON.parse(localStorage.getItem('savedMovies')) || [];

// Genres
const genres = [...new Set(
  films.flatMap(item => item.genres)
)].sort();

genres.forEach(genre => {
  const option = document.createElement('option');
  option.value = genre;
  option.textContent = genre;
  elGenre.appendChild(option);
});

// Save to LocalStorage
function saveToStorage() {
  localStorage.setItem('savedMovies', JSON.stringify(savedMovies));
}

// Render movies
function renderMovies(movieArray) {
  elList.innerHTML = '';

  elEmpty.classList.toggle('hidden', movieArray.length !== 0);

  movieArray.forEach(item => {
    const newCard = document.createElement('div');
    const newImage = document.createElement('img');
    const innerBox = document.createElement('div');
    const newTitle = document.createElement('h3');
    const newText = document.createElement('p');
    const newGenres = document.createElement('p');
    const newBtn = document.createElement('button');

    // Card
    newCard.className =
      'bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition flex flex-col h-full';

    // Image
    newImage.src = item.poster;
    newImage.alt = item.title;
    newImage.className = 'w-full h-[400px] object-cover';

    // Inner box
    innerBox.className =
      'p-5 flex flex-col flex-1 min-h-[240px]';

    // Title
    newTitle.className =
      'text-xl font-bold mb-2 min-h-[40px]';

    newTitle.textContent = item.title;

    // Overview - 2 lines
    newText.className =
      'movie-description text-gray-600 text-sm mb-2';

    newText.textContent = item.overview;

    // Genres
    newGenres.className =
      'text-blue-500 text-sm font-semibold mb-3 min-h-[24px]';

    newGenres.textContent =
      item.genres.join(', ') || 'Unknown genre';

    // Bookmark
    const isSaved = savedMovies.some(
      movie => movie.id === item.id
    );

    newBtn.className = isSaved
      ? 'bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-xl w-full transition mt-auto'
      : 'bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-xl w-full transition mt-auto';

    newBtn.textContent = isSaved
      ? 'Remove Bookmark'
      : 'Bookmark';

    newBtn.addEventListener('click', () => {
      toggleBookmark(item);
    });

    // Append
    innerBox.appendChild(newTitle);
    innerBox.appendChild(newText);
    innerBox.appendChild(newGenres);
    innerBox.appendChild(newBtn);

    newCard.appendChild(newImage);
    newCard.appendChild(innerBox);

    elList.appendChild(newCard);
  });
}

// Toggle bookmark
function toggleBookmark(item) {
  const isSaved = savedMovies.some(
    movie => movie.id === item.id
  );

  if (isSaved) {
    savedMovies = savedMovies.filter(
      movie => movie.id !== item.id
    );
  } else {
    savedMovies.push(item);
  }

  saveToStorage();

  renderSavedMovies();
  renderMovies(getFilteredMovies());
}

// Render saved movies
function renderSavedMovies() {
  elSavedList.innerHTML = '';

  if (savedMovies.length === 0) {
    elSavedList.innerHTML =
      '<p class="text-gray-400">No saved movies yet.</p>';
    return;
  }

  savedMovies.forEach(item => {
    const newBox = document.createElement('div');
    const newTitle = document.createElement('p');
    const newBtn = document.createElement('button');

    newBox.className =
      'bg-white rounded-2xl p-4 flex items-center justify-between gap-4 shadow-sm';

    newTitle.className = 'font-semibold text-lg';
    newTitle.textContent = item.title;

    newBtn.className =
      'bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl transition';

    newBtn.textContent = 'Delete';

    newBtn.addEventListener('click', () => {
      toggleBookmark(item);
    });

    newBox.appendChild(newTitle);
    newBox.appendChild(newBtn);

    elSavedList.appendChild(newBox);
  });
}

// Filter movies
function getFilteredMovies() {
  const selectedGenre = elGenre.value;

  if (selectedGenre === 'All') {
    return films;
  }

  return films.filter(item =>
    item.genres.includes(selectedGenre)
  );
}

// Search
elSearch.addEventListener('click', () => {
  renderMovies(getFilteredMovies());
});

// Auto filter
elGenre.addEventListener('change', () => {
  renderMovies(getFilteredMovies());
});

// Initial render
renderMovies(films);
renderSavedMovies();
