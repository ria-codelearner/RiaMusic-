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


// PLAYLIST NAMES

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


// HTML ELEMENTS

const playlistsSection = document.getElementById("playlistsSection");
const playlistSongsSection = document.getElementById("playlistSongsSection");

const playlistTitle = document.getElementById("playlistTitle");
const songContainer = document.getElementById("songContainer");


// SHOW PLAYLIST SONGS

function showPlaylistSongs(key) {

    playlistsSection.style.display = "none";
    playlistSongsSection.style.display = "block";

    songContainer.innerHTML = "";

    if (!Object.prototype.hasOwnProperty.call(playlists, key)) {
        playlistTitle.textContent = "Playlist Not Found";
        songContainer.textContent = "Please select a valid playlist.";
        return;
    }

    playlistTitle.textContent =
        playlistNames[key] || "Playlist Songs";

    const songs = playlists[key];

    if (songs.length === 0) {
        songContainer.innerHTML =
            '<p class="coming-soon">Coming Soon! 🎵</p>';
        return;
    }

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


// BACK TO PLAYLISTS

function showPlaylists() {

    playlistsSection.style.display = "block";
    playlistSongsSection.style.display = "none";

    window.history.pushState({}, "", window.location.pathname);
}


// PLAYLIST CARD CLICK

document.querySelectorAll(".playlist-card").forEach(card => {

    card.addEventListener("click", function(event) {

        event.preventDefault();

        const url = new URL(this.href);
        const selectedPlaylist = url.searchParams.get("playlist");

        window.history.pushState(
            {},
            "",
            "?playlist=" + selectedPlaylist
        );

        showPlaylistSongs(selectedPlaylist);

    });

});


// BROWSER BACK / FORWARD

window.addEventListener("popstate", function() {

    const key = new URLSearchParams(window.location.search).get("playlist");

    if (key) {
        showPlaylistSongs(key);
    } else {
        playlistsSection.style.display = "block";
        playlistSongsSection.style.display = "none";
    }

});


// DIRECT URL OPEN

const params = new URLSearchParams(window.location.search);
const selectedPlaylist = params.get("playlist");

if (selectedPlaylist) {
    showPlaylistSongs(selectedPlaylist);
}