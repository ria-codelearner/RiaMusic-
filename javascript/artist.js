const artists = {

    arijit: {
        name: "Arijit Singh",
        image: "../Assets/arijit-singh.jfif",
        songs: [
            ["Tum Hi Ho", "Tum Hi Ho.mp3"],
            ["Channa Mereya", "Channa Mereya.mp3"],
            ["Agar Tum Saath Ho", "Agar Tum Saath Ho.mp3"],
            ["Kesariya", "Kesariya.mp3"],
            ["Phir Le Aya Dil", "Phir Le Aya Dil.mp3"],
            ["Ae Dil Hai Mushkil", "Ae Dil Hai Mushkil.mp3"],
            ["Apna Bana Le", "Apna Bana Le.mp3"],
            ["Shayad", "Shayad.mp3"],
            ["Tera Yaar Hoon Main", "Tera Yaar Hoon Main.mp3"],
            ["Khairiyat", "Khairiyat.mp3"]
        ]
    },
    
    shreya: {
        name: "Shreya Ghoshal",
        image: "../Assets/shreya-ghosal.jfif",
        songs: [
            ["Teri Meri", "Teri Meri.mp3"],
            ["Saibo", "Saibo__Times_of_Music_Version_.mp3"],
            ["Sunn Raha Hai", "Sunn Raha Hai.mp3"],
            ["Deewani Mastani", "Deewani Mastani.mp3"],
            ["Chikni Chameli", "Chikni Chameli.mp3"],
            ["Jaadu Hai Nasha Hai", "Jaadu Hai Nasha Hai.mp3"],
            ["Bahara", "Bahara.mp3"],
            ["Samjhawan", "Samjhawan.mp3"],
            ["Pinga", "Pinga.mp3"],
            ["Agar Tum Mil Jao", "Agar Tum Mil Jao.mp3"]
        ]
    },

    sonu: {
        name: "Sonu Nigam",
        image: "../Assets/sonu-nigam.jfif",
        songs: [
            ["Kal Ho Naa Ho", "Kal Ho Naa Ho.mp3"],
            ["Abhi Mujh Mein Kahin", "Abhi Mujh Mein Kahin.mp3"],
            ["Suraj Hua Maddham", "Suraj Hua Maddham.mp3"],
            ["Saathiya", "Saathiya.mp3"],
            ["Main Agar Kahoon", "Main Agar Kahoon.mp3"],
            ["Do Pal", "Do Pal.mp3"],
            ["Sandese Aate Hai", "Sandese Aate Hai.mp3"],
            ["Tanhayee", "Tanhayee.mp3"],
            ["Mere Haath Mein", "Mere Haath Mein.mp3"],
            ["Yeh Dil Deewana", "Yeh Dil Deewana.mp3"]
        ]
    },

    shaan: {
        name: "Shaan",
        image: "../Assets/shaan.jfif",
        songs: [
            ["Chand Sifarish", "Chand Sifarish.mp3"],
            ["Jab Se Tere Naina", "Jab Se Tere Naina.mp3"],
            ["Tan Tana Tan", "Tan Tana Tan.mp3"],
            ["Hey Shona", "Hey Shona.mp3"],
            ["Behti Hawa Sa Tha Woh", "Behti Hawa Sa Tha Woh.mp3"],
            ["Kuch To Hua Hai", "Kuch To Hua Hai.mp3"],
            ["My Dil Goes Mmmm", "My Dil Goes Mmmm.mp3"],
            ["Woh Pehli Baar", "Woh Pehli Baar.mp3"],
            ["Deewangi Deewangi", "Deewangi Deewangi.mp3"],
            ["Dus Bahane", "Dus Bahane.mp3"]
        ]
    },

    rafi: {
        name: "Mohammed Rafi",
        image: "../Assets/mohammed-rafi.jfif",
        songs: [
            ["Baharon Phool Barsao", "Baharon Phool Barsao.mp3"],
            ["Chaudhvin Ka Chand", "Chaudhvin Ka Chand.mp3"],
            ["Likhe Jo Khat Tujhe", "Likhe Jo Khat Tujhe.mp3"],
            ["Gulabi Aankhen", "Gulabi Aankhen.mp3"],
            ["Kya Hua Tera Wada", "Kya Hua Tera Wada.mp3"],
            ["Pukarta Chala Hoon Main", "Pukarta Chala Hoon Main.mp3"],
            ["Aaj Mausam Bada Beimaan Hai", "Aaj Mausam Bada Beimaan Hai.mp3"],
            ["Ehsan Tera Hoga Mujh Par", "Ehsan Tera Hoga Mujh Par.mp3"],
            ["Tum Jo Mil Gaye Ho", "Tum Jo Mil Gaye Ho.mp3"],
            ["Yeh Reshmi Zulfein", "Yeh Reshmi Zulfein.mp3"]
        ]
    }
};


// URL માંથી artist નું નામ મેળવવું
const params = new URLSearchParams(window.location.search);
const artistKey = params.get("artist");

const artist = artists[artistKey];

const artistName = document.getElementById("artistName");
const songContainer = document.getElementById("songContainer");
const audio = document.getElementById("artistAudio");
const playingSong = document.getElementById("playingSong");

if (artist) {
    artistName.textContent = artist.name + " Songs";

    artist.songs.forEach((song, index) => {
        const card = document.createElement("div");

        card.className = "song-card";

        card.innerHTML = `
            <img src="${artist.image}" alt="${artist.name}">
            <h3>${index + 1}. ${song[0]}</h3>
            <p>${artist.name}</p>
            <button type="button">▶</button>
        `;

        const playButton = card.querySelector("button");

        playButton.addEventListener("click", () => {
            audio.src = "../Audio/" + song[1];
            playingSong.textContent = "Playing: " + song[0];
            audio.play();
        });

        songContainer.appendChild(card);
    });

} else {
    artistName.textContent = "Artist Not Found";
}