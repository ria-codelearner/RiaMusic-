const albumSongs = {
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
            artist: "Local Train",
            file: "../audio/Dooron Dooron Unplugged.mp3",
            cover: "../assets/dooron dooron.jfif"
        },
        {
            id: "saibo",
            name: "Saibo",
            artist: "Shreya Ghoshal",
            file: "../audio/Saibo__Times_of_Music_Version_.mp3",
            cover: "../assets/Saibo (Times of Music Version).jfif"
        },
        {
            id: "tum-ho-toh",
            name: "Tum Ho Toh",
            artist: "Unknown",
            file: "../audio/Tum Ho Toh.mp3",
            cover: "../assets/tum-ho-toh.jfif"
        }
    ],

    "90s": [],
    punjabi: [],
    gujarati: [],
    bollywood: [],
    party: []
};

const params = new URLSearchParams(window.location.search);
const album = params.get("album");

const albumTitle = document.getElementById("albumTitle");
const songContainer = document.getElementById("songContainer");

const albumNames = {
    romantic: "Romantic Hits",
    "90s": "90s Hits",
    punjabi: "Punjabi Hits",
    gujarati: "Gujarati Hits",
    bollywood: "Bollywood Hits",
    party: "Party Hits"
};

albumTitle.textContent = albumNames[album] || "Album Songs";

const songs = albumSongs[album] || [];

if (songs.length === 0) {
    songContainer.innerHTML =
        '<p class="coming-soon">Coming Soon! 🎵</p>';
} else {
    songs.forEach((song, index) => {
        const card = document.createElement("div");

        card.className = "song-card";

        card.innerHTML = `
            <img src="${song.cover}" alt="${song.name}">
            <div class="song-info">
                <h3>${song.name}</h3>
                <p>${song.artist}</p>
            </div>
        `;

        card.addEventListener("click", function () {
            window.parent.postMessage({
                type: "PLAY_QUEUE",
                songs: songs,
                index: index
            }, window.location.origin);
        });

        songContainer.appendChild(card);
    });
}