## Overview:
RAWG Game Explorer is a simple web application for finding video games. The home page shows popular games and lets users browse by genre with one click. Users can also search the RAWG Video Games Database by title, filter results by genre (Action, RPG, Strategy, Indie), and sort by relevance, highest rating, or newest release date. Selecting any title opens a detailed view with its description, release date, rating, platforms, and genres.

## Tech Stack:
Frontend: HTML5, CSS3 (responsive CSS Grid, custom properties, and automatic dark mode via prefers-color-scheme), and Vanilla JavaScript (fetch API with async/await).

Backend: Python, FastAPI, Uvicorn, and Requests.

## How It Works:
The backend is a single file, `backend/main.py`. It has two endpoints:

- `GET /api/games?search=...&genres=...&ordering=...` searches RAWG for games. All three are optional; without `search`, it lists games in the chosen order (the home page uses `ordering=-added` for popular games).
- `GET /api/games/{game_id}` gets the details of one game.

The same server also serves the frontend, so the page and the API share one address.

## Local Setup:
Clone the repository:

git clone https://github.com/JustKidding0605/rawg-game-explorer.git
cd rawg-game-explorer

Create and activate a Python virtual environment in backend/:

cd backend
python -m venv venv
# On macOS/Linux:
source venv/bin/activate

# On Windows (PowerShell):
.\venv\Scripts\Activate

Install backend dependencies:

pip install -r requirements.txt

Set your RAWG API key (get one free at https://rawg.io/apidocs):

# On macOS/Linux:
export RAWG_API_KEY=your_api_key_here

# On Windows (PowerShell):
$env:RAWG_API_KEY="your_api_key_here"

Start the server:

uvicorn main:app --reload

Then open [http://127.0.0.1:8000](http://127.0.0.1:8000) in your browser.
