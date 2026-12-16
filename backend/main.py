import os
from pathlib import Path

import requests
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles

RAWG_API_KEY = os.environ.get("RAWG_API_KEY")
RAWG_URL = "https://api.rawg.io/api/games"
FRONTEND_DIR = Path(__file__).resolve().parent.parent / "frontend"

app = FastAPI(title="RAWG Game Explorer")


def fetch_from_rawg(url, params):
    params["key"] = RAWG_API_KEY
    response = requests.get(url, params=params, timeout=10)
    if not response.ok:
        raise HTTPException(status_code=response.status_code, detail="Could not load data from RAWG")
    return response.json()


@app.get("/api/games")
def search_games(search: str = "", genres: str = "", ordering: str = ""):
    # With no search term, RAWG lists games by the chosen ordering (the home page uses this for popular games).
    params = {}
    if search:
        params["search"] = search
    if genres:
        params["genres"] = genres
    if ordering:
        params["ordering"] = ordering
    return fetch_from_rawg(RAWG_URL, params)


@app.get("/api/games/{game_id}")
def get_game(game_id: int):
    return fetch_from_rawg(f"{RAWG_URL}/{game_id}", {})


# Serve the frontend from the same server, so the browser and the API share one address.
app.mount("/", StaticFiles(directory=FRONTEND_DIR, html=True), name="frontend")
