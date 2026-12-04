const librarySection = document.getElementById("librarySection");
const likedSongsSection = document.getElementById("likedSongsSection");
const likedSongContainer = document.getElementById("likedSongContainer");

// localStorageમાંથી Liked Songs મેળવો
let likedSongs = JSON.parse(
    localStorage.getItem("likedSongs") || "[]"
);

// Library બતાવો
function showLibrary() {
    librarySection.style.display = "block";
    likedSongsSection.style.display = "none";

    window.history.pushState({}, "", window.location.pathname);
}

// Liked Songs બતાવો
function showLikedSongs() {
    librarySection.style.display = "none";
    likedSongsSection.style.display = "block";

    displayLikedSongs();
}

// Liked Songs Display કરો
function displayLikedSongs() {

    likedSongs = JSON.parse(
        localStorage.getItem("likedSongs") || "[]"
    );

    likedSongContainer.innerHTML = "";

    if (likedSongs.length === 0) {
        likedSongContainer.innerHTML =
            '<p class="empty-message">No liked songs yet. 💚</p>';
        return;
    }

    likedSongs.forEach((song, index) => {

        const card = document.createElement("div");

        card.className = "liked-song-card";

        card.innerHTML = `
            <img src="${song.cover}" alt="${song.name}">
            <div class="liked-song-info">
                <h3>${song.name}</h3>
                <p>${song.artist}</p>
            </div>
        `;

        // Song પર ક્લિક કરતાં Play થશે
        card.addEventListener("click", function () {

            window.parent.postMessage({
                type: "PLAY_QUEUE",
                songs: likedSongs,
                index: index
            }, window.location.origin);

        });

        likedSongContainer.appendChild(card);

    });
}

// Liked Songs Card પર ક્લિક
const likedSongsCard = document.querySelector(
    '.library-card[href="?section=liked"]'
);

likedSongsCard.addEventListener("click", function (event) {

    event.preventDefault();

    window.history.pushState(
        {},
        "",
        "?section=liked"
    );

    showLikedSongs();
});

// Browser Back / Forward
window.addEventListener("popstate", function () {

    const params = new URLSearchParams(window.location.search);

    if (params.get("section") === "liked") {
        showLikedSongs();
    } else {
        librarySection.style.display = "block";
        likedSongsSection.style.display = "none";
    }

});

// URL દ્વારા સીધા Liked Songs ખોલવા
const params = new URLSearchParams(window.location.search);

if (params.get("section") === "liked") {
    showLikedSongs();
} else {
    librarySection.style.display = "block";
    likedSongsSection.style.display = "none";
}