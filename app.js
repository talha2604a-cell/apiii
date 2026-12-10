
const API_KEY = "04c35731a5ee918f014970082a0088b1";
const API_URL = "https://api.themoviedb.org/3/discover/movie";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";
let page = 10;
let movieContainer = document.getElementById("movieContainer");
let nextBtn = document.getElementById("nextBtn");
let prevBtn = document.getElementById("prevBtn");
let pageNumber = document.getElementById("pageNumber");
let themeBtn = document.getElementById("themeBtn");
async function fetchMovies() {
    try {
        movieContainer.innerHTML = "Loading...";

        let res = await fetch(`${API_URL}?sort_by=popularity.desc&api_key=${API_KEY}&page=${page}`);
        let data = await res.json();
        movieContainer.innerHTML = "";
        data.results.forEach(movie => {
            movieContainer.innerHTML += `
                <div class="movie-card">
                    <img src="${movie.poster_path ? IMAGE_URL + movie.poster_path : 'https://placehold.co/500x750'}">
                    <div class="movie-info">
                        <h3>${movie.title}</h3>
                        <p>${movie.vote_average.toFixed(1)} / 10</p>
                        <p>${movie.release_date || "No date"}</p>
                       <p>${movie.overview ? movie.overview.slice(0, 100) + "..." : "No description"}</p>
                    </div>
                </div>`;
        });
        pageNumber.innerText = "Page " + page;
        prevBtn.disabled = page === 1;
        nextBtn.disabled = page === data.total_pages;
    } catch (error) {
        movieContainer.innerHTML = "Movies not found!";
        console.log(error);
    }
}
nextBtn.onclick = () => { page++; fetchMovies(); };
prevBtn.onclick = () => { if (page > 1) page--; fetchMovies(); };
themeBtn.onclick = () => {
    document.body.classList.toggle("dark");
    let dark = document.body.classList.contains("dark");
    themeBtn.innerText = dark ? "Light Mode" : "Dark Mode";
    localStorage.setItem("theme", dark ? "dark" : "light");
};
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.innerText = "Light Mode";
}
fetchMovies();
