const artists = {
    arijit: {
        name: "Arijit Singh",
        songs: []
    },
    shreya: {
        name: "Shreya Ghoshal",
        songs: [
            ["Vaaroon Forever", "../audio/Vaaroon Forever.mp3", "../assets/vaaroon forever.jfif"],
            ["Saibo", "../audio/Saibo__Times_of_Music_Version_.mp3", "../assets/Saibo (Times of Music Version).jfif"]
        ]
    },
    sonu: {
        name: "Sonu Nigam",
        songs: []
    },
    shaan: {
        name: "Shaan",
        songs: []
    },
    rafi: {
        name: "Mohammed Rafi",
        songs: []
    }
};

// HTML Elements
const artistsSection = document.getElementById("artistsSection");
const artistSongsSection = document.getElementById("artistSongsSection");
const artistName = document.getElementById("artistName");
const songContainer = document.getElementById("songContainer");

// URL Parameters
const params = new URLSearchParams(window.location.search);
const artistKey = params.get("artist");


// SHOW ARTIST SONGS

function showArtistSongs(key) {

    const artist = artists[key];

    if (!artist) {
        artistName.textContent = "Artist Not Found";
        songContainer.innerHTML = "";
        artistsSection.style.display = "none";
        artistSongsSection.style.display = "block";
        return;
    }

    artistsSection.style.display = "none";
    artistSongsSection.style.display = "block";

    artistName.textContent = artist.name + " Songs";
    songContainer.innerHTML = "";

    const currentQueue = artist.songs.map((song, index) => ({
        id: key + "-" + index,
        name: song[0],
        file: song[1],
        cover: song[2],
        artist: artist.name
    }));

    if (currentQueue.length === 0) {
        songContainer.textContent = "Coming Soon! Songs will be added here.";
    }

    currentQueue.forEach((song, index) => {

        const card = document.createElement("div");
        card.className = "song-card";

        card.innerHTML = `
            <img src="${song.cover}" alt="${song.name}">
            <h3>${index + 1}. ${song.name}</h3>
            <p>${artist.name}</p>
            <button type="button">▶</button>
        `;

        card.addEventListener("click", () => {
            window.parent.postMessage({
                type: "PLAY_QUEUE",
                songs: currentQueue,
                index: index
            }, window.location.origin);
        });

        songContainer.appendChild(card);
    });
}


// SHOW ALL ARTISTS

function showArtists() {

    artistsSection.style.display = "block";
    artistSongsSection.style.display = "none";

    window.history.pushState({}, "", window.location.pathname);
}


// ARTIST CARD CLICK

document.querySelectorAll(".artist-card").forEach(card => {

    card.addEventListener("click", function(event) {

        event.preventDefault();

        const url = new URL(this.href);
        const selectedArtist = url.searchParams.get("artist");

        window.history.pushState({}, "", "?artist=" + selectedArtist);

        showArtistSongs(selectedArtist);
    });
});


// BROWSER BACK / FORWARD

window.addEventListener("popstate", function() {

    const key = new URLSearchParams(window.location.search).get("artist");

    if (key) {
        showArtistSongs(key);
    } else {
        artistsSection.style.display = "block";
        artistSongsSection.style.display = "none";
    }
});


// DIRECT URL OPEN

if (artistKey) {
    showArtistSongs(artistKey);
} else {
    showArtists();
}