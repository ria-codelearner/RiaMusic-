const likedSongContainer = document.getElementById("likedSongContainer");

// Get liked songs from localStorage
let likedSongs = JSON.parse(
    localStorage.getItem("likedSongs") || "[]"
);

// Show liked songs
function displayLikedSongs() {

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

// Display songs when page opens
displayLikedSongs();