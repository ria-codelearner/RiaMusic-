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
        },
        {
            id: "tum-ho-toh",
            name: "Tum Ho Toh",
            artist: "Vishal Mishra and Hansika Pareek",
            file: "../audio/Tum Ho Toh.mp3",
            cover: "../assets/tum-ho-toh.jfif"
        }
    ],

    party: [],
    bollywood: [],
    classical: [],
    ghazal: [],
    lofi: [],
    "90s": []
};

// GET SELECTED GENRE

const params = new URLSearchParams(window.location.search);
const genre = params.get("genre");

const genreTitle = document.getElementById("genreTitle");
const songContainer = document.getElementById("songContainer");

const songs = genreSongs[genre];

if (songs) {

    genreTitle.textContent =
        genre.charAt(0).toUpperCase() + genre.slice(1) + " Songs";

    if (songs.length === 0) {
        songContainer.innerHTML =
            "<p>Coming Soon! Songs will be added here. 🎵</p>";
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

} else {

    genreTitle.textContent = "Genre Not Found";
    songContainer.textContent = "Please select a valid genre.";
}