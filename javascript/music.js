const audio = document.getElementById("mainaudio");

// ===============================
// RECOMMENDED SONGS
// ===============================

const recommendedSongs = [
    {
        name: "Bavra Mann",
        artist: "Swanand Kirkire",
        file: "../Audio/Bavra-maan.mp3",
        cover: "../Assets/bavra-mann.jfif"
    },
    {
        name: "Dooron Dooron",
        artist: "Paresh Pahuja",
        file: "../Audio/Dooron Dooron Unplugged.mp3",
        cover: "../Assets/dooron dooron.jfif"
    },
    {
        name: "Khat",
        artist: "Navjot Ahuja",
        file: "../Audio/Khat.mp3",
        cover: "../Assets/Khat.jfif"
    },
    {
        name: "Vaaroon Forever",
        artist: "Romy, Shreya Ghoshal",
        file: "../Audio/Vaaroon Forever.mp3",
        cover: "../Assets/vaaroon forever.jfif"
    },
    {
        name: "Saibo",
        artist: "Palash Sen",
        file: "../Audio/Saibo__Times_of_Music_Version_.mp3",
        cover: "../Assets/Saibo (Times of Music Version).jfif"
    }
];

// ===============================
// TRENDING SONGS
// ===============================

const trendingSongs = [
    {
        name: "Tum Ho Toh",
        artist: "Vishal Mishra and Hansika Pareek",
        file: "../Audio/Tum Ho Toh.mp3",
        cover: "../assets/tum-ho-toh.jfif"
    },
    {
        name: "Song Name 2",
        artist: "Singer Name 2",
        file: "../Audio/song2.mp3",
        cover: "../Assets/song2.jpg"
    },
    {
        name: "Song Name 3",
        artist: "Singer Name 3",
        file: "../Audio/song3.mp3",
        cover: "../Assets/song3.jpg"
    },
    {
        name: "Song Name 4",
        artist: "Singer Name 4",
        file: "../Audio/song4.mp3",
        cover: "../Assets/song4.jpg"
    }
];

// ===============================
// PLAYER VARIABLES
// ===============================

let currentQueue = [];
let currentIndex = 0;
let currentGroup = "";

let shuffle = false;

// 0 = Off
// 1 = Repeat All
// 2 = Repeat One

let repeat = 0;

let likedSongs = JSON.parse(
    localStorage.getItem("likedSongs") || "[]"
);

// ===============================
// HTML ELEMENTS
// ===============================

const playbtn = document.getElementById("playbtn");
const sideplaybtn = document.getElementById("sideplaybtn");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

// ===============================
// PLAY SONG
// ===============================

function playSong(index, group) {

    const songs = group === "recommended"
        ? recommendedSongs
        : trendingSongs;

    if (index < 0 || index >= songs.length) return;

    currentGroup = group;
    currentQueue = songs;
    currentIndex = index;

    const song = currentQueue[currentIndex];

    // Update song information
    document.getElementById("sidecover").src = song.cover;
    document.getElementById("sidesongname").innerText = song.name;
    document.getElementById("sideartistname").innerText = song.artist;

    document.getElementById("bottomcover").src = song.cover;
    document.getElementById("bottomsongname").innerText = song.name;
    document.getElementById("bottomartistname").innerText = song.artist;

    // Play audio
    audio.src = song.file;
    audio.load();

    progress.value = 0;
    document.getElementById("currenttime").innerText = "0:00";
    document.getElementById("duration").innerText = "0:00";

    audio.play()
        .then(updatePlayButtons)
        .catch(error => {
            console.error("Song Play Error:", error);
        });

    updateLikeButtons();
}

// ===============================
// SONG CARD CLICK
// ===============================

document.addEventListener("click", function(event) {

    const card = event.target.closest(".song-card");

    if (!card) return;

    const group = card.dataset.group;
    const index = Number(card.dataset.index);

    if (!group || !Number.isInteger(index)) return;

    playSong(index, group);
});

// ===============================
// PLAY / PAUSE
// ===============================

function togglePlay() {

    if (!currentQueue.length) {
        playSong(0, "recommended");
        return;
    }

    if (audio.paused) {
        audio.play().catch(error => console.error(error));
    } else {
        audio.pause();
    }
}

// ===============================
// UPDATE PLAY BUTTONS
// ===============================

function updatePlayButtons() {

    const symbol = audio.paused ? "▶" : "⏸";

    playbtn.innerText = symbol;
    sideplaybtn.innerText = symbol;
}

audio.addEventListener("play", updatePlayButtons);
audio.addEventListener("pause", updatePlayButtons);

// ===============================
// NEXT SONG
// ===============================

function nextSong() {

    if (!currentQueue.length) return;

    if (shuffle && currentQueue.length > 1) {

        let randomIndex;

        do {
            randomIndex = Math.floor(
                Math.random() * currentQueue.length
            );
        } while (randomIndex === currentIndex);

        playSong(randomIndex, currentGroup);

    } else {

        let nextIndex = currentIndex + 1;

        if (nextIndex >= currentQueue.length) {
            nextIndex = 0;
        }

        playSong(nextIndex, currentGroup);
    }
}

// ===============================
// PREVIOUS SONG
// ===============================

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

    playSong(previousIndex, currentGroup);
}

// ===============================
// SHUFFLE
// ===============================

function toggleShuffle() {

    shuffle = !shuffle;

    document.getElementById("shufflebtn")
        .classList.toggle("active", shuffle);

    document.getElementById("sideshufflebtn")
        .classList.toggle("active", shuffle);
}

// ===============================
// REPEAT
// ===============================

function toggleRepeat() {

    repeat = (repeat + 1) % 3;

    const symbol = repeat === 2 ? "🔂" : "🔁";

    document.getElementById("repeatbtn").innerText = symbol;
    document.getElementById("siderepeatbtn").innerText = symbol;

    document.getElementById("repeatbtn")
        .classList.toggle("active", repeat !== 0);

    document.getElementById("siderepeatbtn")
        .classList.toggle("active", repeat !== 0);
}

// ===============================
// AUTOMATIC NEXT SONG
// ===============================

audio.addEventListener("ended", function() {

    if (repeat === 2) {

        audio.currentTime = 0;
        audio.play();

    } else if (repeat === 1) {

        nextSong();

    } else if (shuffle) {

        nextSong();

    } else if (currentIndex < currentQueue.length - 1) {

        nextSong();

    } else {

        audio.currentTime = 0;
        updatePlayButtons();
    }
});

// ===============================
// VOLUME
// ===============================

volume.addEventListener("input", function() {
    audio.volume = Number(volume.value);
});

audio.volume = Number(volume.value);

// ===============================
// PROGRESS BAR
// ===============================

audio.addEventListener("timeupdate", function() {

    if (audio.duration && isFinite(audio.duration)) {

        progress.value =
            (audio.currentTime / audio.duration) * 100;

        document.getElementById("currenttime").innerText =
            formatTime(audio.currentTime);
    }
});

// Change song position
progress.addEventListener("input", function() {

    if (audio.duration && isFinite(audio.duration)) {

        audio.currentTime =
            (progress.value / 100) * audio.duration;
    }
});

// Show duration
audio.addEventListener("loadedmetadata", function() {

    document.getElementById("duration").innerText =
        formatTime(audio.duration);
});

// ===============================
// TIME FORMAT
// ===============================

function formatTime(time) {

    if (!isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return minutes + ":" +
        String(seconds).padStart(2, "0");
}

// ===============================
// LIKE SONGS
// ===============================

function toggleLike() {

    if (!currentQueue.length) return;

    const song = currentQueue[currentIndex];

    const songId = currentGroup + "-" + currentIndex;

    const existingIndex = likedSongs.findIndex(
        item => item.id === songId
    );

    if (existingIndex === -1) {

        likedSongs.push({
            id: songId,
            ...song
        });

    } else {

        likedSongs.splice(existingIndex, 1);
    }

    localStorage.setItem(
        "likedSongs",
        JSON.stringify(likedSongs)
    );

    updateLikeButtons();
}

// Update like buttons
function updateLikeButtons() {

    if (!currentQueue.length) return;

    const songId = currentGroup + "-" + currentIndex;

    const isLiked = likedSongs.some(
        item => item.id === songId
    );

    document.getElementById("likebtn").innerText =
        isLiked ? "♥" : "♡";

    document.getElementById("sidelikebtn").innerText =
        isLiked ? "♥" : "♡";

    document.getElementById("likebtn")
        .classList.toggle("liked", isLiked);

    document.getElementById("sidelikebtn")
        .classList.toggle("liked", isLiked);
}