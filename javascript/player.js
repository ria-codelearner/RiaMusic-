const audio = document.getElementById("mainaudio");

let currentQueue = [];
let currentIndex = 0;
let shuffle = false;
let repeat = 0;

let likedSongs = JSON.parse(
    localStorage.getItem("likedSongs") || "[]"
);

const playbtn = document.getElementById("playbtn");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const bottomCover = document.getElementById("bottomcover");
const bottomSongName = document.getElementById("bottomsongname");
const bottomArtistName = document.getElementById("bottomartistname");

// INITIAL PLAYER DISPLAY

bottomCover.style.display = "none";
bottomSongName.innerText = "Play Your Song 🎵";
bottomArtistName.innerText = "";

playbtn.innerText = "▶";

// SEND CURRENT SONG TO SIDE PANEL

function sendNowPlaying(song) {
    window.parent.postMessage({
        type: "NOW_PLAYING",
        song: {
            name: song.name,
            artist: song.artist,
            cover: song.cover
        }
    }, window.location.origin);
}

// SEND PLAYER STATUS TO SIDE PANEL

function sendPlayerState() {
    const song = currentQueue[currentIndex];

    const isLiked = song && likedSongs.some(
        item => item.id === song.id
    );

    window.parent.postMessage({
        type: "PLAYER_STATE",
        paused: audio.paused,
        isLiked: Boolean(isLiked),
        shuffle: shuffle,
        repeat: repeat
    }, window.location.origin);
}

// RECEIVE MESSAGES

window.addEventListener("message", function(event) {

    if (event.origin !== window.location.origin) return;

    if (event.data.type === "PLAY_QUEUE") {

        currentQueue = event.data.songs || [];

        playSong(
            Number.isInteger(event.data.index)
                ? event.data.index
                : 0
        );
    }

    // RECEIVE SIDE PANEL CONTROLS

    if (event.data.type === "PLAYER_CONTROL") {

        switch (event.data.action) {

            case "play":
                togglePlay();
                break;

            case "next":
                nextSong();
                break;

            case "previous":
                previousSong();
                break;

            case "shuffle":
                toggleShuffle();
                break;

            case "repeat":
                toggleRepeat();
                break;

            case "like":
                toggleLike();
                break;

            default:

                if (
                    typeof event.data.action === "string" &&
                    event.data.action.startsWith("seek:")
                ) {
                    const value = Number(
                        event.data.action.split(":")[1]
                    );

                    if (
                        Number.isFinite(value) &&
                        audio.duration &&
                        isFinite(audio.duration)
                    ) {
                        audio.currentTime =
                            (value / 100) * audio.duration;
                    }
                }
        }
    }
});

// PLAY SONG

function playSong(index) {

    if (!currentQueue.length) return;
    if (index < 0 || index >= currentQueue.length) return;

    currentIndex = index;

    const song = currentQueue[currentIndex];

    bottomCover.src = song.cover;
    bottomCover.style.display = "block";

    bottomSongName.innerText = song.name;
    bottomArtistName.innerText = song.artist;

    sendNowPlaying(song);

    audio.src = song.file;
    audio.load();

    progress.value = 0;

    document.getElementById("currenttime").innerText = "0:00";
    document.getElementById("duration").innerText = "0:00";

    audio.play().catch(error => console.log(error));

    updateLikeButton();
    sendPlayerState();
}

// PLAY / PAUSE

function togglePlay() {

    if (!currentQueue.length) return;

    if (audio.paused) {
        audio.play().catch(error => console.log(error));
    } else {
        audio.pause();
    }
}

function updatePlayButton() {
    playbtn.innerText = audio.paused ? "▶" : "⏸";
    sendPlayerState();
}

audio.addEventListener("play", updatePlayButton);
audio.addEventListener("pause", updatePlayButton);

// NEXT SONG

function nextSong() {

    if (!currentQueue.length) return;

    if (shuffle && currentQueue.length > 1) {

        let randomIndex;

        do {
            randomIndex = Math.floor(
                Math.random() * currentQueue.length
            );
        } while (randomIndex === currentIndex);

        playSong(randomIndex);

    } else {

        let nextIndex = currentIndex + 1;

        if (nextIndex >= currentQueue.length) {
            nextIndex = 0;
        }

        playSong(nextIndex);
    }
}

// PREVIOUS SONG

function previousSong() {

    if (!currentQueue.length) return;

    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }

    let previousIndex = currentIndex - 1;

    if (previousIndex < 0) {
        previousIndex = currentQueue.length - 1;
    }

    playSong(previousIndex);
}

// SHUFFLE

function toggleShuffle() {

    shuffle = !shuffle;

    document.getElementById("shufflebtn")
        .classList.toggle("active", shuffle);

    sendPlayerState();
}

// REPEAT

function toggleRepeat() {

    repeat = (repeat + 1) % 3;

    document.getElementById("repeatbtn").innerText =
        repeat === 2 ? "🔂" : "🔁";

    document.getElementById("repeatbtn")
        .classList.toggle("active", repeat !== 0);

    sendPlayerState();
}

// AUTO NEXT

audio.addEventListener("ended", function() {

    if (repeat === 2) {

        audio.currentTime = 0;
        audio.play();

    } else if (repeat === 1 || shuffle) {

        nextSong();

    } else if (currentIndex < currentQueue.length - 1) {

        nextSong();

    } else {

        audio.currentTime = 0;
        updatePlayButton();
    }
});

// VOLUME

volume.addEventListener("input", function() {
    audio.volume = Number(volume.value);
});

audio.volume = Number(volume.value);

// TIME FORMAT

function formatTime(time) {

    if (!isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return minutes + ":" + String(seconds).padStart(2, "0");
}

// PROGRESS SYNC

audio.addEventListener("timeupdate", function() {

    if (audio.duration && isFinite(audio.duration)) {

        const percentage =
            (audio.currentTime / audio.duration) * 100;

        const current = formatTime(audio.currentTime);
        const total = formatTime(audio.duration);

        progress.value = percentage;

        document.getElementById("currenttime").innerText = current;

        window.parent.postMessage({
            type: "PLAYER_PROGRESS",
            progress: percentage,
            currentTime: current,
            duration: total
        }, window.location.origin);
    }
});

progress.addEventListener("input", function() {

    if (audio.duration && isFinite(audio.duration)) {
        audio.currentTime =
            (progress.value / 100) * audio.duration;
    }
});

audio.addEventListener("loadedmetadata", function() {

    document.getElementById("duration").innerText =
        formatTime(audio.duration);
});

// LIKE

function toggleLike() {

    if (!currentQueue.length) return;

    const song = currentQueue[currentIndex];

    const existingIndex = likedSongs.findIndex(
        item => item.id === song.id
    );

    if (existingIndex === -1) {
        likedSongs.push(song);
    } else {
        likedSongs.splice(existingIndex, 1);
    }

    localStorage.setItem(
        "likedSongs",
        JSON.stringify(likedSongs)
    );

    updateLikeButton();
    sendPlayerState();
}

// UPDATE LIKE BUTTON

function updateLikeButton() {

    if (!currentQueue.length) return;

    const song = currentQueue[currentIndex];

    const isLiked = likedSongs.some(
        item => item.id === song.id
    );

    document.getElementById("likebtn").innerText =
        isLiked ? "♥" : "♡";

    document.getElementById("likebtn")
        .classList.toggle("liked", isLiked);
}