const genreSongs = {

    gujarati: [
        {
            id: "saibo_re",
            name: "Saibo Re",
            artist: "Kirtidan Gadhvi, Priya Saraiya",
            file: "../audio/Saibo Re.mp3",
            cover: "../assets/saibo_re.jfif"
        },
        {
            id: "haye_hali_ave",
            name: "Tu_Haye_Hali_Ave",
            artist: "Jigardan Gadhavi, Om Baraiya, Rahul Munjariya",
            file: "",
            cover: "../assets/tu_haye_hali_ave.jfif"
        }
    ],

    punjabi: [
        {
            id: "saajna_raazi",
            name: "Saajna Raazi",
            artist: "Satinder Sartaaj",
            file: "../audio/Saajna Raazi.mp3",
            cover: "../assets/saajan_raazi.jfif"
        },
        {
            id: "jind_mahi",
            name: "Jind Mahi",
            artist: "Malkit Singh",
            file: "../audio/Jind Mahi.mp3",
            cover: "../assets/jind_mahi.jfif"
        }
    ],

    telugu: [
        {
            id: "vachindamma",
            name: "Vachindamma",
            artist: "Sid Sriram",
            file: "../audio/Vachindamma.mp3",
            cover: "../assets/vachindamma.jfif"
        },
        {
            id: "shiva",
            name: "Shiva Thandavame",
            artist: "Jakes Bejoy",
            file: "../audio/Shiva Thandavame.mp3",
            cover: "../assets/shiva.jfif"
        }
    ],

    sad: [
        {
            id: "jaan_nisaar",
            name: "Jaan Nisaar",
            artist: "Arjit Singh",
            file: "../audio/Jaan Nisaar.mp3",
            cover: "../assets/jaan_nisaar.jfif"
        },
        {
            id: "jeena_jeena",
            name: "Jeena Jeena",
            artist: "Atif Aslam",
            file: "../audio/Jeena Jeena.mp3",
            cover: "../assets/jeena_jeena.jfif"
        }
    ],

    devotional: [
        {
            id: "namo_namo",
            name: "Namo Namo",
            artist: "Amit Trivedi",
            file: "../audio/Namo Namo.mp3",
            cover: "../assets/namo_namo.jfif"
        },
        {
            id: "palanhare",
            name: "O Paalanhare",
            artist: "Lata Mangeshkar, Udit Narayan",
            file: "../audio/O Paalanhare.mp3",
            cover: "../assets/palanhare.jfif"
        },
        {
            id: "mourya",
            name: "Morya ke darshan mein",
            artist: "",
            file: "../audio/Morya ke darshan mein.mp3",
            cover: "../assets/mourya.jfif"
        },
        {
            id: "mataji",
            name: "O Maa",
            artist: "Kinjal Dave",
            file: "../audio/O Maa.mp3",
            cover: "../assets/mataji.jfif"
        }
    ],

    romantic: [
        {
            id: "apna_bana_le",
            name: "Apna Bana Le",
            artist: "Arjit Singh",
            file: "../audio/Apna Bana Le.mp3",
            cover: "../assets/apna_bana_le.jfif"
        },
        {
            id: "saibo",
            name: "Saibo",
            artist: "Tochi Raina, Shreya Ghoshal",
            file: "../audio/saibo.mp3",
            cover: "../assets/saibo.jfif"
        }
    ],

    party: [
        {
            id: "popat",
            name: "Popat",
            artist: "Rakesh Barot & Jahnvi Shimankar",
            file: "",
            cover: "../assets/popat.jfif"
        }
    ],

    bollywood: [
        {
            id: "channa_ve",
            name: "Channa Ve",
            artist: "Mansheel Gujral, Akhil Sachdeva",
            file: "",
            cover: "../assets/channa_ve.jfif",
        }
    ],

    classical: [
        {
            id: "aaj_ibaadat",
            name: "Aaj Ibaadat",
            artist: "Javed Bashir",
            file: "",
            cover: "../assets/aaj_ibaadat.jfif"
        }
    ],

    ghazal: [
        {
            id: "hoshwalon_ko",
            name: "Hoshwalon Ko Khabar Kya",
            artist: "Jagjit Singh",
            file: "",
            cover: "../assets/hoshwalon.jfif"
        },
        {
            id: "apki_ankhon",
            name: "Apki Ankhon Mein",
            artist: "Kishore Kumar aur Lata Mangeshkar",
            file: "",
            cover: "../assets/apki_ankhon.jfif"
        }
    ],

    lofi: [
        {
            id: "lofi_1",
            name: "Saudebaazi",
            artist: "Javed Ali",
            file: "",
            cover: "../assets/lofi_1.jfif"
        }
    ],

    marathi: [
        {
            id: "yad_lagla",
            name: "Yad Lagla",
            artist: "Ajay Gogavale",
            file: "",
            cover: "../assets/yad_lagla.jfif"
        }
    ]
};


// HTML ELEMENTS

const genresSection = document.getElementById("genresSection");
const genreSongsSection = document.getElementById("genreSongsSection");

const genreTitle = document.getElementById("genreTitle");
const songContainer = document.getElementById("songContainer");


// SHOW GENRE SONGS

function showGenreSongs(key) {

    const songs = genreSongs[key];

    genresSection.style.display = "none";
    genreSongsSection.style.display = "block";

    songContainer.innerHTML = "";

    if (!songs) {
        genreTitle.textContent = "Genre Not Found";
        songContainer.textContent = "Please select a valid genre.";
        return;
    }

    genreTitle.textContent =
        key.charAt(0).toUpperCase() + key.slice(1) + " Songs";

    if (songs.length === 0) {
        songContainer.innerHTML =
            "<p>Coming Soon! Songs will be added here. 🎵</p>";
        return;
    }

    songs.forEach((song, index) => {

        const card = document.createElement("div");
        card.className = "song-card";

        card.innerHTML = `
            <img src="${song.cover}" alt="${song.name}">
            <h3>${song.name}</h3>
            <p>${song.artist}</p>
        `;

        card.addEventListener("click", function() {

            window.parent.postMessage({
                type: "PLAY_QUEUE",
                songs: songs,
                index: index
            }, window.location.origin);

        });

        songContainer.appendChild(card);
    });
}


// BACK TO GENRES

function showGenres() {

    genresSection.style.display = "block";
    genreSongsSection.style.display = "none";

    window.history.pushState({}, "", window.location.pathname);
}


// GENRE CARD CLICK

document.querySelectorAll(".genre-card").forEach(card => {

    card.addEventListener("click", function(event) {

        event.preventDefault();

        const url = new URL(this.href);
        const selectedGenre = url.searchParams.get("genre");

        window.history.pushState(
            {},
            "",
            "?genre=" + selectedGenre
        );

        showGenreSongs(selectedGenre);
    });

});


// BROWSER BACK / FORWARD

window.addEventListener("popstate", function() {

    const key = new URLSearchParams(window.location.search).get("genre");

    if (key) {
        showGenreSongs(key);
    } else {
        genresSection.style.display = "block";
        genreSongsSection.style.display = "none";
    }

});


// DIRECT URL OPEN

const params = new URLSearchParams(window.location.search);
const selectedGenre = params.get("genre");

if (selectedGenre) {
    showGenreSongs(selectedGenre);
}