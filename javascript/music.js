const recommendedSongs = [
    {
        name: "Bavra Mann",
        artist: "Swanand Kirkire",
        file: "../audio/Bavra-maan.mp3",
        cover: "../assets/bavra-mann.jfif"
    },
    {
        name: "Dooron Dooron",
        artist: "Paresh Pahuja",
        file: "../audio/Dooron Dooron Unplugged.mp3",
        cover: "../assets/dooron dooron.jfif"
    },
    {
        name: "Khat",
        artist: "Navjot Ahuja",
        file: "../audio/Khat.mp3",
        cover: "../assets/Khat.jfif"
    },
    {
        name: "Vaaroon Forever",
        artist: "Romy, Shreya Ghoshal",
        file: "../audio/Vaaroon Forever.mp3",
        cover: "../assets/vaaroon forever.jfif"
    },
    {
        name: "Saibo",
        artist: "Palash Sen",
        file: "../audio/Saibo__Times_of_Music_Version_.mp3",
        cover: "../assets/Saibo (Times of Music Version).jfif"
    }
];

const trendingSongs = [
    {
        name: "Tum Ho Toh",
        artist: "Vishal Mishra and Hansika Pareek",
        file: "../audio/Tum Ho Toh.mp3",
        cover: "../assets/tum-ho-toh.jfif"
    },
    {
        name: "Song Name 2",
        artist: "Singer Name 2",
        file: "../audio/song2.mp3",
        cover: "../assets/song2.jpg"
    },
    {
        name: "Song Name 3",
        artist: "Singer Name 3",
        file: "../audio/song3.mp3",
        cover: "../assets/song3.jpg"
    },
    {
        name: "Song Name 4",
        artist: "Singer Name 4",
        file: "../audio/song4.mp3",
        cover: "../assets/song4.jpg"
    }
];

document.addEventListener("click", function(event) {

    const card = event.target.closest(".song-card");

    if (!card) return;

    const group = card.dataset.group;
    const index = Number(card.dataset.index);

    if (!group || !Number.isInteger(index)) return;

    const songs = group === "recommended"
        ? recommendedSongs
        : trendingSongs;

    window.parent.postMessage({
        type: "PLAY_QUEUE",
        songs: songs,
        index: index
    }, window.location.origin);
});