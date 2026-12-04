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
        }
    ],

    "90s": [],
    punjabi: [],
    gujarati: [],
    bollywood: [],
    party: []
};

const albumNames = {
    romantic: "Romantic Hits",
    "90s": "90s Hits",
    punjabi: "Punjabi Hits",
    gujarati: "Gujarati Hits",
    bollywood: "Bollywood Hits",
    party: "Party Hits"
};

const albumsSection = document.getElementById("albumsSection");
const albumSongsSection = document.getElementById("albumSongsSection");
const albumTitle = document.getElementById("albumTitle");
const songContainer = document.getElementById("songContainer");

function showAlbums() {
    albumsSection.style.display = "block";
    albumSongsSection.style.display = "none";

    window.history.pushState({}, "", "albums.html");
}

function showAlbumSongs(album) {
    albumsSection.style.display = "none";
    albumSongsSection.style.display = "block";

    albumTitle.textContent = albumNames[album] || "Album Songs";

    songContainer.innerHTML = "";

    const songs = albumSongs[album] || [];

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

// Album Card પર ક્લિક
document.querySelectorAll(".album-card").forEach(card => {
    card.addEventListener("click", function(event) {
        event.preventDefault();

        const url = new URL(this.href);
        const selectedAlbum = url.searchParams.get("album");

        window.history.pushState({}, "", "?album=" + selectedAlbum);

        showAlbumSongs(selectedAlbum);
    });
});

// Back અને browser navigation
window.addEventListener("popstate", function() {
    const album = new URLSearchParams(window.location.search).get("album");

    if (album && albumSongs[album]) {
        showAlbumSongs(album);
    } else {
        showAlbums();
    }
});

// Page ફરી ખોલાય ત્યારે URL પ્રમાણે Section બતાવવો
const params = new URLSearchParams(window.location.search);
const selectedAlbum = params.get("album");

if (selectedAlbum && albumSongs[selectedAlbum]) {
    showAlbumSongs(selectedAlbum);
} else {
    showAlbums();
}