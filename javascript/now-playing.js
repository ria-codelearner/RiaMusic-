const sideCover = document.getElementById("sideCover");
const sideSongName = document.getElementById("sideSongName");
const sideArtistName = document.getElementById("sideArtistName");

const sidePlayBtn = document.getElementById("sidePlayBtn");
const sideLikeBtn = document.getElementById("sideLikeBtn");
const sideShuffleBtn = document.getElementById("sideShuffleBtn");
const sideRepeatBtn = document.getElementById("sideRepeatBtn");

const sideProgress = document.getElementById("sideProgress");
const sideCurrentTime = document.getElementById("sideCurrentTime");
const sideDuration = document.getElementById("sideDuration");

// INITIAL SIDE PANEL DISPLAY

sideCover.style.display = "none";
sideSongName.innerText = "Play Your Song 🎵";
sideArtistName.innerText = "";

sidePlayBtn.innerText = "▶";
sideLikeBtn.innerText = "♡";
sideProgress.value = 0;

sideCurrentTime.innerText = "0:00";
sideDuration.innerText = "0:00";

// SEND CONTROL COMMAND TO MAIN PAGE

function sendPlayerCommand(action) {
    window.parent.postMessage({
        type: "PLAYER_CONTROL",
        action: action
    }, window.location.origin);
}

// PLAY / PAUSE

function sideTogglePlay() {
    sendPlayerCommand("play");
}

// NEXT SONG

function sideNextSong() {
    sendPlayerCommand("next");
}

// PREVIOUS SONG

function sidePreviousSong() {
    sendPlayerCommand("previous");
}

// SHUFFLE

function sideToggleShuffle() {
    sendPlayerCommand("shuffle");
}

// REPEAT

function sideToggleRepeat() {
    sendPlayerCommand("repeat");
}

// LIKE

function sideToggleLike() {
    sendPlayerCommand("like");
}

// PROGRESS BAR

sideProgress.addEventListener("input", function() {
    sendPlayerCommand("seek:" + sideProgress.value);
});

// RECEIVE PLAYER UPDATES

window.addEventListener("message", function(event) {

    if (event.origin !== window.location.origin) return;

    const data = event.data;

    // CURRENT SONG INFORMATION

    if (data.type === "NOW_PLAYING") {

        const song = data.song;

        if (!song) return;

        sideCover.src = song.cover;
        sideCover.style.display = "block";

        sideSongName.innerText = song.name;
        sideArtistName.innerText = song.artist;
    }

    // PLAY / PAUSE STATUS

    if (data.type === "PLAYER_STATE") {

        sidePlayBtn.innerText = data.paused ? "▶" : "⏸";

        sideLikeBtn.innerText = data.isLiked ? "♥" : "♡";
        sideLikeBtn.classList.toggle("liked", data.isLiked);

        sideShuffleBtn.classList.toggle("active", data.shuffle);

        sideRepeatBtn.innerText =
            data.repeat === 2 ? "🔂" : "🔁";

        sideRepeatBtn.classList.toggle(
            "active",
            data.repeat !== 0
        );
    }

    // PROGRESS UPDATE

    if (data.type === "PLAYER_PROGRESS") {

        sideProgress.value = data.progress || 0;

        sideCurrentTime.innerText = data.currentTime || "0:00";
        sideDuration.innerText = data.duration || "0:00";
    }
});