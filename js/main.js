const API_KEY = "eba8b9a7199efdcb0ca1f96879b83c44";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

let currentCategory = "trending/all/day";

function fetchMovies(category) {
  const url = `${BASE_URL}/${category}?api_key=${API_KEY}`;
  fetch(url)
    .then(response => response.json())
    .then(data => displayMovies(data.results))
    .catch(err => console.error("Error fetching movies:", err));
}


function displayMovies(movies) {
  const cards = document.querySelectorAll(".card");
  
  cards.forEach((card, index) => {
    const infoDiv = card.querySelector(".mov-info");
    const imgTag = card.querySelector("img");

    if (movies[index]) {
      const movie = movies[index];
      imgTag.src = movie.poster_path ? IMAGE_URL + movie.poster_path : "images/placeholder.jpg";

      infoDiv.innerHTML = `
        <h5 style="color:white;">${movie.title || movie.name}</h5>
        <p style="color:white; font-size:0.8rem;">${movie.overview || "No overview available"}</p>
        <p style="color:white;">Rate: ${movie.vote_average || "N/A"} | Release: ${movie.release_date || movie.first_air_date || "N/A"}</p>
      `;
    } else {
      imgTag.src = "images/placeholder.jpg";
      infoDiv.innerHTML = "";
    }
  });
}


const navLinks = document.querySelectorAll(".navbar-nav a");
navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const text = link.textContent.trim().toLowerCase();
    switch(text){
      case "now playing": currentCategory = "movie/now_playing"; break;
      case "popular": currentCategory = "movie/popular"; break;
      case "top rated": currentCategory = "movie/top_rated"; break;
      case "trending": currentCategory = "trending/all/day"; break;
      case "upcoming": currentCategory = "movie/upcoming"; break;
      default: currentCategory = "trending/all/day";
    }
    fetchMovies(currentCategory);
  });
});


const searchInput = document.getElementById("formGroupExampleInput");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim();
  if(query){
    const searchUrl = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;
    fetch(searchUrl)
      .then(res => res.json())
      .then(data => displayMovies(data.results))
      .catch(err => console.error("Error searching movies:", err));
  } else {

    fetchMovies("trending/all/day");
  }
});


const contactForm = document.querySelector(".contact form");
contactForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const inputs = contactForm.querySelectorAll("input");
  let valid = true;

  contactForm.querySelectorAll(".error-msg").forEach(el => el.remove());

  inputs.forEach(input => {
    let error = "";
    if(input.placeholder.toLowerCase().includes("name")){
      if(!/^[a-zA-Z ]{2,}$/.test(input.value)) error = "Name must be letters only";
    }
    if(input.placeholder.toLowerCase().includes("email")){
      if(!/^\S+@\S+\.\S+$/.test(input.value)) error = "Invalid email";
    }
    if(input.placeholder.toLowerCase().includes("phone")){
      if(!/^\d{6,15}$/.test(input.value)) error = "Invalid phone number";
    }
    if(input.placeholder.toLowerCase().includes("age")){
      if(!/^\d{1,3}$/.test(input.value) || input.value < 1 || input.value > 120) error = "Invalid age";
    }
    if(input.placeholder.toLowerCase().includes("password")){
      if(input.value.length < 6) error = "Password must be at least 6 characters";
      if(input.placeholder.toLowerCase().includes("reenter")){
        const pass = contactForm.querySelector('input[placeholder*="Password"]:not([placeholder*="Re"])').value;
        if(input.value !== pass) error = "Passwords do not match";
      }
    }

    if(error){
      valid = false;
      const msg = document.createElement("div");
      msg.classList.add("error-msg");
      msg.style.color = "red";
      msg.style.fontSize = "0.8rem";
      msg.textContent = error;
      input.parentElement.appendChild(msg);
    }
  });

  if(valid){
    alert("Form submitted successfully!");
    contactForm.reset();
  }
});


fetchMovies(currentCategory);
