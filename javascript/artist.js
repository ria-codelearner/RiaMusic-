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

const params = new URLSearchParams(window.location.search);
const artistKey = params.get("artist");
const artist = artists[artistKey];

const artistName = document.getElementById("artistName");
const songContainer = document.getElementById("songContainer");

let currentQueue = [];

if (artist) {
    artistName.textContent = artist.name + " Songs";

    currentQueue = artist.songs.map((song, index) => ({
        id: artistKey + "-" + index,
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
} else {
    artistName.textContent = "Artist Not Found";
}
