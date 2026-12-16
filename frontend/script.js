const BACKEND_URL = '/api';

const loader = document.getElementById('loader');
const errorBox = document.getElementById('error');
const hero = document.getElementById('hero');
const views = {
    home: document.getElementById('home'),
    results: document.getElementById('results-view'),
    detail: document.getElementById('detail'),
};

// The list view (home or results) the Back button on the detail view returns to.
let lastListView = 'home';

function showError(message) {
    errorBox.textContent = message;
    errorBox.hidden = false;
}

function clearError() {
    errorBox.textContent = '';
    errorBox.hidden = true;
}

function showView(name) {
    Object.entries(views).forEach(([key, element]) => {
        element.hidden = key !== name;
    });
    hero.hidden = name !== 'home';
    if(name !== 'detail') {
        lastListView = name;
    }
    window.scrollTo(0, 0);
}

// Fetches JSON from the backend, showing the loader while it waits.
// Returns the data, or null after showing an error.
const fetchJson = async(url, errorLabel) => {
    clearError();
    loader.hidden = false;
    try {
        const response = await fetch(url);
        if(response.ok) {
            return await response.json();
        } else {
            console.error('HTTP error:', response.status, response.statusText);
            showError(`${errorLabel} (${response.status}). Please try again.`);
            return null;
        }
    }
    catch(error) {
        console.error(error);
        showError('Network error. Check your connection and try again.');
        return null;
    }
    finally {
        loader.hidden = true;
    }
}

const fetchGames = (params) => {
    const query = new URLSearchParams(params).toString();
    return fetchJson(`${BACKEND_URL}/games?${query}`, 'Server error');
}

function createGameCard(game) {
    const card = document.createElement('div');
    card.innerHTML = `
        <img src="${game.background_image}" alt="${game.name}">
        <h2>${game.name}</h2>
        <p>Released: ${game.released}</p>
        <p>Rating: ${game.rating}</p>
    `;
    card.addEventListener('click', () => {
        showGameDetail(game.id);
    });
    return card;
}

function renderGameGrid(container, games) {
    container.innerHTML = '';
    games.forEach(game => {
        container.appendChild(createGameCard(game));
    });
}

// --- Home page ---

const loadPopularGames = async() => {
    const data = await fetchGames({ ordering: '-added' });
    if(data) {
        renderGameGrid(document.getElementById('popular-games'), data.results.slice(0, 12));
    }
}

const browseGenre = async(genre, label) => {
    document.getElementById('search-input').value = '';
    document.getElementById('genre-select').value = genre;
    const data = await fetchGames({ genres: genre, ordering: '-added' });
    if(data) {
        renderResults(data.results, `Popular ${label} games`, `No ${label} games found.`);
    }
}

// --- Search results ---

const searchGames = async(searchTerm, genres, ordering) => {
    const data = await fetchGames({ search: searchTerm, genres: genres, ordering: ordering });
    if(data) {
        renderResults(data.results, `Results for "${searchTerm}"`, `No games found for "${searchTerm}". Try another search?`);
    }
}

function renderResults(games, title, emptyMessage) {
    const container = document.getElementById('results');
    document.getElementById('results-title').textContent = title;
    if(games.length === 0) {
        container.innerHTML = '';
        const message = document.createElement('p');
        message.textContent = emptyMessage;
        container.appendChild(message);
    } else {
        renderGameGrid(container, games);
    }
    showView('results');
}

// --- Detail view ---

function renderDetail(game) {
    const detailContainer = document.getElementById('detail');
    detailContainer.innerHTML = `
        <h2>${game.name}</h2>
        <img src="${game.background_image}" alt="${game.name}">
        <p>${game.description_raw}</p>
        <p>Released: ${game.released} Rating: ${game.rating}</p>
        <p>Platforms: ${game.platforms?.map(p => p.platform.name).join(', ') || 'N/A'}</p>
        <p>Genres: ${game.genres?.map(genre => genre.name).join(', ') || 'N/A'}</p>
        <button id="back-button">Back</button>
    `
    showView('detail');

    document.getElementById('back-button').addEventListener('click', () => {
        showView(lastListView);
    });
}

const showGameDetail = async(gameId) => {
    const data = await fetchJson(`${BACKEND_URL}/games/${gameId}`, "Couldn't load game details");
    if(data) {
        renderDetail(data);
    }
}

// --- Event listeners ---

function handleSearch(event) {
    event.preventDefault();
    const genresSelect = document.getElementById('genre-select').value;
    const orderingSelect = document.getElementById('ordering-select').value;
    const searchTerm = document.getElementById('search-input').value;
    if(searchTerm.trim() === '') {
        showError('Please enter a game name');
        return;
    }
    searchGames(searchTerm, genresSelect, orderingSelect);
}

const form = document.getElementById('search-form');
form.addEventListener('submit', handleSearch);

document.querySelectorAll('#genre-links button').forEach(button => {
    button.addEventListener('click', () => {
        browseGenre(button.dataset.genre, button.textContent);
    });
});

loadPopularGames();
