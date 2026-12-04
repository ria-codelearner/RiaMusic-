const genreSongs = {

    gujarati: [],
    punjabi: [],
    telugu: [],

    sad: [
        {
            id: "khat",
            name: "Khat",
            artist: "Navjot Ahuja",
            file: "../audio/Khat.mp3",
            cover: "../assets/Khat.jfif"
        }
    ],

    devotional: [],

    romantic: [
        {
            id: "bavra-mann",
            name: "Bavra Mann",
            artist: "Swanand Kirkire",
            file: "../audio/Bavra-maan.mp3",
            cover: "../assets/bavra-mann.jfif"
        },
        {
            id: "dooron-dooron",
            name: "Dooron Dooron",
            artist: "Paresh Pahuja",
            file: "../audio/Dooron Dooron Unplugged.mp3",
            cover: "../assets/dooron dooron.jfif"
        },
        {
            id: "saibo",
            name: "Saibo",
            artist: "Palash Sen",
            file: "../audio/Saibo__Times_of_Music_Version_.mp3",
            cover: "../assets/Saibo (Times of Music Version).jfif"
        }
    ],

    party: [],
    bollywood: [],
    classical: [],
    ghazal: [],
    lofi: [],
    "90s": []
};


// HTML ELEMENTS

const genresSection = document.getElementById("genresSection");
const genreSongsSection = document.getElementById("genreSongsSection");

const genreTitle = document.getElementById("genreTitle");
const songContainer = document.getElementById("songContainer");


// SHOW GENRE SONGS

function showGenreSongs(key) {

    const songs = genreSongs[key];

    genresSection.style.display = "none";
    genreSongsSection.style.display = "block";

    songContainer.innerHTML = "";

    if (!songs) {
        genreTitle.textContent = "Genre Not Found";
        songContainer.textContent = "Please select a valid genre.";
        return;
    }

    genreTitle.textContent =
        key.charAt(0).toUpperCase() + key.slice(1) + " Songs";

    if (songs.length === 0) {
        songContainer.innerHTML =
            "<p>Coming Soon! Songs will be added here. 🎵</p>";
        return;
    }

    songs.forEach((song, index) => {

        const card = document.createElement("div");
        card.className = "song-card";

        card.innerHTML = `
            <img src="${song.cover}" alt="${song.name}">
            <h3>${song.name}</h3>
            <p>${song.artist}</p>
        `;

        card.addEventListener("click", function() {

            window.parent.postMessage({
                type: "PLAY_QUEUE",
                songs: songs,
                index: index
            }, window.location.origin);

        });

        songContainer.appendChild(card);
    });
}


// BACK TO GENRES

function showGenres() {

    genresSection.style.display = "block";
    genreSongsSection.style.display = "none";

    window.history.pushState({}, "", window.location.pathname);
}


// GENRE CARD CLICK

document.querySelectorAll(".genre-card").forEach(card => {

    card.addEventListener("click", function(event) {

        event.preventDefault();

        const url = new URL(this.href);
        const selectedGenre = url.searchParams.get("genre");

        window.history.pushState(
            {},
            "",
            "?genre=" + selectedGenre
        );

        showGenreSongs(selectedGenre);
    });

});


// BROWSER BACK / FORWARD

window.addEventListener("popstate", function() {

    const key = new URLSearchParams(window.location.search).get("genre");

    if (key) {
        showGenreSongs(key);
    } else {
        genresSection.style.display = "block";
        genreSongsSection.style.display = "none";
    }

});


// DIRECT URL OPEN

const params = new URLSearchParams(window.location.search);
const selectedGenre = params.get("genre");

if (selectedGenre) {
    showGenreSongs(selectedGenre);
}