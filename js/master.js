const API_BASE = "https://free-to-play-games-database.p.rapidapi.com/api";

class UI {
  static displayLoader(containerId) {
    document.getElementById(
      containerId
    ).innerHTML = `<div class="loader">Loading...</div>`;
  }

  static displayGames(games) {
    const container = document.getElementById("games-container");
    container.innerHTML = games
      .map(
        (game) => `
        <div class="col-md-4 col-lg-3 col-sm-6 card" data-id="${game.id}">
          <img src="${game.thumbnail}" alt="${game.title}" class="card-img-top">
          <div class="card-body">
            <h5 class="card-title text-white">${game.title}</h5>
            <p class="card-text text-white">${game.short_description.slice(
              0,
              15
            )}...</p>
            <div>
              <span class="tag">${game.genre}</span>
              <span class="tag">${game.platform}</span>
            </div>
          </div>
        </div>
      `
      )
      .join("");
  }

  static displayDetails(game) {
    const details = document.getElementById("details-container");
    details.innerHTML = `
      <div class="details-row">
        <img src="${game.thumbnail}" alt="${game.title}" class="img-fluid">
        <div class="details-text">
          <h2>${game.title}</h2>
          <p><strong>Genre:</strong> ${game.genre}</p>
          <p><strong>Platform:</strong> ${game.platform}</p>
          <p><strong>Status:</strong> ${game.status}</p>
          <p>${game.description.slice(0, 400)}</p>
          <a href="${
            game.game_url
          }" target="_blank" class="btn btn-outline-warning">Show Game</a>
        </div>
      </div>
    `;
    document.getElementById("details-section").classList.add("active");
  }

  static showError(containerId, message) {
    document.getElementById(
      containerId
    ).innerHTML = `<div class="loader">${message}</div>`;
  }
}

class Game {
  static async getGames(category = "mmorpg") {
    try {
      UI.displayLoader("games-container");

      const options = {
        method: "GET",
        headers: {
          "x-rapidapi-key":
            "2fab8575b7msh4af9ad16f8fcc0ep1fd07djsna6f8e0432748",
          "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
        },
      };

      const response = await fetch(
        `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`,
        options
      );
      const data = await response.json();

      UI.displayGames(data);
    } catch (error) {
      console.error(error);
      UI.showError("games-container", "Failed to load games.");
    }
  }
}

class GameDetails {
  static async getDetails(id) {
    try {
      UI.displayLoader("details-container");

      const options = {
        method: "GET",
        headers: {
          "x-rapidapi-key":
            "2fab8575b7msh4af9ad16f8fcc0ep1fd07djsna6f8e0432748",
          "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
        },
      };

      const response = await fetch(
        `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`,
        options
      );
      const data = await response.json();
      UI.displayDetails(data);
    } catch (error) {
      console.error(error);
      UI.showError("details-container", "Failed to load game details.");
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  Game.getGames();

  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.category;
      Game.getGames(category);

      document.querySelectorAll(".nav-link").forEach((link) => {
        link.classList.remove("active");
      });
      btn.classList.add("active");
    });
  });

  document.getElementById("games-container").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const gameId = card.dataset.id;
    GameDetails.getDetails(gameId);
  });

  document.getElementById("close-details").addEventListener("click", () => {
    document.getElementById("details-section").classList.remove("active");
  });
});
