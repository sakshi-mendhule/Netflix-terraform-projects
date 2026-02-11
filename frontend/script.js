const API_URL = "YOUR_API_URL/movies";

fetch(API_URL)
  .then(response => response.json())
  .then(data => {
      const container = document.getElementById("movies");
      data.forEach(movie => {
          const div = document.createElement("div");
          div.innerHTML = `<h3>${movie.title}</h3>`;
          container.appendChild(div);
      });
  });
