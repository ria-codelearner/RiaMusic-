const searchInput = document.getElementById("globalSearch");
const searchResults = document.getElementById("searchResults");

// PLAYLIST DATA
const searchPlaylists = [
    { key: "90s", name: "90s Hits" },
    { key: "80s", name: "80s Hits" },
    { key: "punjabi", name: "Punjabi Hits" },
    { key: "gujarati", name: "Gujarati Hits" },
    { key: "romantic", name: "Romantic Hits" },
    { key: "party", name: "Party Hits" },
    { key: "sad", name: "Sad Songs" },
    { key: "devotional", name: "Devotional Songs" }
];

// ARTIST DATA
const searchArtists = [
    { key: "arijit", name: "Arijit Singh", cover: "../assets/arijit.jfif" },
    { key: "shreya", name: "Shreya Ghoshal", cover: "../assets/shreya.jfif" },
    { key: "sonu", name: "Sonu Nigam", cover: "../assets/sonu.jfif" },
    { key: "shaan", name: "Shaan", cover: "../assets/shaan.jfif" },
    { key: "rafi", name: "Mohammed Rafi", cover: "../assets/mohmad-rafi.jfif" }
];

// HOME SONG DATA
const searchSongs = [
    ...recommendedSongs,
    ...trendingSongs
];

// REMOVE DUPLICATE SONGS
function getUniqueSongs(songs) {
    const unique = new Map();

    songs.forEach(song => {
        const key = song.id || (song.name + "-" + song.artist);

        if (!unique.has(key)) {
            unique.set(key, song);
        }
    });

    return [...unique.values()];
}

// DISPLAY SEARCH RESULTS
function displaySearchResults(query) {
    searchResults.innerHTML = "";

    if (!query.trim()) {
        searchResults.classList.remove("show");
        return;
    }

    const text = query.toLowerCase();

    const matchedSongs = getUniqueSongs(searchSongs).filter(song =>
        song.name.toLowerCase().includes(text) ||
        song.artist.toLowerCase().includes(text)
    );

    const matchedArtists = searchArtists.filter(artist =>
        artist.name.toLowerCase().includes(text)
    );

    const matchedPlaylists = searchPlaylists.filter(playlist =>
        playlist.name.toLowerCase().includes(text)
    );

    if (
        matchedSongs.length === 0 &&
        matchedArtists.length === 0 &&
        matchedPlaylists.length === 0
    ) {
        searchResults.innerHTML =
            '<div class="search-no-result">No results found 🎵</div>';

        searchResults.classList.add("show");
        return;
    }

    matchedSongs.forEach(song => {
        const item = document.createElement("div");
        item.className = "search-result-item";

        const img = document.createElement("img");
        img.src = song.cover;
        img.alt = song.name;

        const info = document.createElement("div");
        info.className = "search-result-info";

        const title = document.createElement("h4");
        title.textContent = song.name;

        const subtitle = document.createElement("p");
        subtitle.textContent = "Song • " + song.artist;

        info.append(title, subtitle);
        item.append(img, info);

        item.addEventListener("click", () => {
            window.parent.postMessage({
                type: "PLAY_QUEUE",
                songs: [song],
                index: 0
            }, window.location.origin);

            searchResults.classList.remove("show");
            searchInput.value = "";
        });

        searchResults.appendChild(item);
    });

    matchedArtists.forEach(artist => {
        const item = document.createElement("div");
        item.className = "search-result-item";

        const img = document.createElement("img");
        img.src = artist.cover;
        img.alt = artist.name;

        const info = document.createElement("div");
        info.className = "search-result-info";

        const title = document.createElement("h4");
        title.textContent = artist.name;

        const subtitle = document.createElement("p");
        subtitle.textContent = "Artist";

        info.append(title, subtitle);
        item.append(img, info);

        item.addEventListener("click", () => {
            window.location.href =
                "artist.html?artist=" + artist.key;
        });

        searchResults.appendChild(item);
    });

    matchedPlaylists.forEach(playlist => {
        const item = document.createElement("div");
        item.className = "search-result-item";

        const img = document.createElement("img");
        img.src = "../assets/banner.jfif";
        img.alt = playlist.name;

        const info = document.createElement("div");
        info.className = "search-result-info";

        const title = document.createElement("h4");
        title.textContent = playlist.name;

        const subtitle = document.createElement("p");
        subtitle.textContent = "Playlist";

        info.append(title, subtitle);
        item.append(img, info);

        item.addEventListener("click", () => {
            window.location.href =
                "playlist-songs.html?playlist=" + playlist.key;
        });

        searchResults.appendChild(item);
    });

    searchResults.classList.add("show");
}

// LIVE SEARCH
searchInput.addEventListener("input", function() {
    displaySearchResults(this.value);
});

// CLOSE RESULTS WHEN CLICKING OUTSIDE
document.addEventListener("click", function(event) {
    if (!event.target.closest(".search-box")) {
        searchResults.classList.remove("show");
    }
});