const playlists = {
    "90s": [],
    "80s": [],
    punjabi: [],
    gujarati: [],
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
    party: [],
    sad: [
        {
            id: "khat",
            name: "Khat",
            artist: "Navjot Ahuja",
            file: "../audio/Khat.mp3",
            cover: "../assets/Khat.jfif"
        }
    ],
    devotional: []
};

const playlistNames = {
    "90s": "90s Hits",
    "80s": "80s Hits",
    punjabi: "Punjabi Hits",
    gujarati: "Gujarati Hits",
    romantic: "Romantic Hits",
    party: "Party Hits",
    sad: "Sad Songs",
    devotional: "Devotional Songs"
};

const params = new URLSearchParams(window.location.search);
const playlist = params.get("playlist");

const playlistTitle = document.getElementById("playlistTitle");
const songContainer = document.getElementById("songContainer");

playlistTitle.textContent =
    playlistNames[playlist] || "Playlist Songs";

const songs = playlists[playlist] || [];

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