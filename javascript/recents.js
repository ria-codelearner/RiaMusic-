const recentsSongContainer = document.getElementById("recentsSongContainer");

// Get recently played songs
let recentSongs = JSON.parse(
    localStorage.getItem("recentSongs") || "[]"
);

// Display recent songs
function displayRecentSongs() {

    recentsSongContainer.innerHTML = "";

    if (recentSongs.length === 0) {
        recentsSongContainer.innerHTML =
            '<p class="empty-message">No recently played songs yet. 🎧</p>';
        return;
    }

    recentSongs.forEach((song, index) => {

        const card = document.createElement("div");

        card.className = "recents-song-card";

        card.innerHTML = `
            <img src="${song.cover}" alt="${song.name}">
            <div class="recents-song-info">
                <h3>${song.name}</h3>
                <p>${song.artist}</p>
            </div>
        `;

        card.addEventListener("click", function () {

            window.parent.postMessage({
                type: "PLAY_QUEUE",
                songs: recentSongs,
                index: index
            }, window.location.origin);

        });

        recentsSongContainer.appendChild(card);

    });
}

displayRecentSongs();