let songs = [
    {
        name: "Aari Aari",
        artist: "Shashwat Sachdev, Bombay Rockers",
        poster: "Assets/song-posters/Aari Aari.jpg",
        audio: "Assets/music/Aari.mp3"
    },
    {
        name: "Aaj Ki Raat",
        artist: "Sachin-Jigar, Madhubanti Bagchi",
        poster: "Assets/song-posters/Aaj ki raat.jpg",
        audio: "Assets/music/Aaj Ki Raat.mp3"
    },
    {
        name: "Apna Bana Le",
        artist: "Sachin-Jigar, Arijit Singh",
        poster: "Assets/song-posters/Apna Bana Le.jpg",
        audio: "Assets/music/Apna Bana Le.mp3"
    },
    {
        name: "Chaleya",
        artist: "Anirudh Ravichander, Arijit Singh, Shilpa Rao",
        poster: "Assets/song-posters/Chaleya.jpg",
        audio: "Assets/music/Chaleya.mp3"
    },
    {
        name: "Daddy Cool",
        artist: "Raghav Sachar, Paroma Das Gupta",
        poster: "Assets/song-posters/Daddy cool.jpg",
        audio: "Assets/music/Daddy cool.mp3"
    },
    {
        name: "Gehra hua",
        artist: "Shashwat Sachdev, Arijit Singh, Armaan Khan",
        poster: "Assets/song-posters/Gehra Hua.jpg",
        audio: "Assets/music/Gehra hua.mp3"
    },
    {
        name: "Heeriye",
        artist: "Jasleen Royal, Arijit Singh",
        poster: "Assets/song-posters/Heeriye.jpg",
        audio: "Assets/music/Heeriye.mp3"
    },
    {
        name: "Ji ji re ji",
        artist: "Ajay-Atul, Shreya Ghoshal",
        poster: "Assets/song-posters/Ji Ji re Ji.jpg",
        audio: "Assets/music/Ji Ji re Ji.mp3"
    },
    {
        name: "Kesariya",
        artist: "Pritam, Arijit Singh",
        poster: "Assets/song-posters/Kesariya.jpg",
        audio: "Assets/music/Kesariya.mp3"
    },
    {
        name: "Leher",
        artist: "Pritam, Arijit Singh",
        poster: "Assets/song-posters/Leher.jpg",
        audio: "Assets/music/Leher.mp3"
    },
    {
        name: "Naina",
        artist: "Diljit Dosanjh, Badshah, Raj Ranjodh",
        poster: "Assets/song-posters/Naina.jpg",
        audio: "Assets/music/Naina.mp3"
    },
    {
        name: "O Maahi",
        artist: "Pritam, Arijit Singh",
        poster: "Assets/song-posters/O Maahi.jpg",
        audio: "Assets/music/O Maahi.mp3"
    },
    {
        name: "Pehele bhi mai",
        artist: "Vishal Mishra",
        poster: "Assets/song-posters/Pehele Bhi mai.jpg",
        audio: "Assets/music/Pehele Bhi mai.mp3"
    },
    {
        name: "Saiyaara",
        artist: "Tanishk Bagchi, Faheem Abdullah, Arslan Nizami",
        poster: "Assets/song-posters/Saiyaara.jpg",
        audio: "Assets/music/Saiyaara.mp3"
    },
    {
        name: "Satranga",
        artist: "Arijit Singh, Shreyas Puranik",
        poster: "Assets/song-posters/Satranga.jpg",
        audio: "Assets/music/Satranga.mp3"
    }
];

let artists = [
    {
        name: "Arijit Singh",
        image: "Assets/Artists/Arijit Singh.jpg"
    },
    {
        name: "A.R. Rehman",
        image: "Assets/Artists/AR Rehman.jpg"
    },
    {
        name: "Anirudh Ravichander",
        image: "Assets/Artists/Anirudh ravichander.jpg"
    },
    {
        name: "Badshah",
        image: "Assets/Artists/Badshah.jpg"
    },
    {
        name: "Diljit Dosanjh",
        image: "Assets/Artists/Diljit dosanjh.jpg"
    },
    {
        name: "Neha Kakkar",
        image: "Assets/Artists/Neha Kakkar.jpg"
    },
    {
        name: "Pritam",
        image: "Assets/Artists/Pritam.jpg"
    },
    {
        name: "Shreya Ghosal",
        image: "Assets/Artists/Shreya Ghosal.jpg"
    },
    {
        name: "Siddhu Moosewala",
        image: "Assets/Artists/Sidhu Moose wala.jpg"
    },
    {
        name: "Yo Yo Honey Singh",
        image: "Assets/Artists/yoyo honey singh.jpg"
    }
];

let songContainer = document.querySelector(".songs")
// console.log(songContainer)

songs.forEach((song) => {
    songContainer.innerHTML += `
    <div class="song" data-index="${songs.indexOf(song)}">

        <div class="song-image">
            <img src="${song.poster}" alt="${song.name}">
        </div>

        <div class="song-name">
            ${song.name}
        </div>
        <div class="creater-name">
            ${song.artist}
        </div>
        <div class="play-button">
            <img src="Assets/play.svg" alt="play">
        </div>

    </div>`
})

let artistContainer = document.querySelector(".artists")
// console.log(artistContainer)

artists.forEach((artist) => {
    artistContainer.innerHTML += `
    <div class="artist">
        <div class="artist-image">
            <img src="${artist.image}" alt="">
        </div>
        <div class="artist-name">
            ${artist.name}
        </div>
        <div class="creater-name">
            Artist
        </div>
        <div class="play">
            <img src="Assets/play.svg" alt="play">
        </div>
    </div>`
})

let audio = new Audio()
let currentSongIndex = -1
let isReloaded = false;


// - currentSongIndex batayega currently kaunsa song play ho raha hai.
// - Number(index) string index ko number mein convert karega.
// - Next/Previous functionality isi index par depend karegi.

let songPoster = document.querySelector(".song-info img")
let songName = document.querySelector(".song-info h4")
let artistName = document.querySelector(".song-info p")
let playBtn = document.querySelector(".controls img:nth-child(2)")

let songCards = document.querySelectorAll(".song")
songCards.forEach((card) => {
    let play = card.querySelector(".play-button")
    play.addEventListener("click", () => {
        let index = card.dataset.index
        currentSongIndex = Number(index)
        // console.log(index);
        // console.log(songs[index])
        playSong(currentSongIndex)
    })
})

function playSong(index) {
    let selectedSong = songs[index]
    localStorage.setItem("currentSongIndex", index);
    songPoster.src = selectedSong.poster
    songName.innerText = selectedSong.name
    artistName.innerText = selectedSong.artist
    localStorage.removeItem("currentTime");
    audio.src = selectedSong.audio
    playBtn.src = "Assets/pause.svg"
    audio.play()
}

playBtn.addEventListener("click", () => {
    if (audio.paused) {
        audio.play()
        playBtn.src = "Assets/pause.svg"
    }
    else {
        audio.pause()
        playBtn.src = "Assets/play.svg"
    }
})

let progressBar = document.querySelector(".progress input");

let currentTime = document.querySelector(".progress span:first-child");

let totalDuration = document.querySelector(".progress span:last-child");


audio.addEventListener("loadedmetadata", () => {

    let minutes = Math.floor(audio.duration / 60);
    let seconds = Math.floor(audio.duration % 60);

    totalDuration.innerText = `${minutes}:${String(seconds).padStart(2, "0")}`;
    let savedTime = localStorage.getItem("currentTime");

    if (savedTime !== null) {
        audio.currentTime = Number(savedTime);
    }

});

// Jab audio load hota hai, browser loadedmetadata event fire karta hai. Is event se humein song ki total duration milti hai.
// - audio.duration → total duration in seconds.
// - Math.floor() → decimal remove karta hai.
// - String().padStart(2, "0") → single digit seconds ko 05 jaisa banata hai

audio.addEventListener("timeupdate", () => {

    let minutes = Math.floor(audio.currentTime / 60);
    let seconds = Math.floor(audio.currentTime % 60);

    currentTime.innerText = `${minutes}:${String(seconds).padStart(2, "0")}`;
    progressBar.value = (audio.currentTime / audio.duration) * 100;
    localStorage.setItem("currentTime", audio.currentTime);

});

// audio.addEventListener("timeupdate", () => {
//     console.log(audio.currentTime);
// });

// timeupdate actually HTML Audio/Video API ka built-in event hai.
// How does timeupdate work?
// Jab audio ka playback time change hota hai, browser automatically ye event trigger karta hai.

// Concept samjho:
// - audio.currentTime = current playback time.
// - audio.duration = total duration.
// - Dono ka ratio × 100 = percentage completed.
// Example: Agar song 200 seconds ka hai aur 100 seconds play ho chuka hai, progress bar 50% ho jayegi.




progressBar.addEventListener("input", () => {

    audio.currentTime = (progressBar.value / 100) * audio.duration;

});

// audio.currentTime change karne se playback position change ho jaati hai.




audio.addEventListener("ended", () => {
    if (currentSongIndex < songs.length - 1) {
        currentSongIndex++;
    } else {
        currentSongIndex = 0;
    }

    playSong(currentSongIndex);
});

// Concept: ended is much better than manually comparing current time with total duration.




let nextBtn = document.querySelector(".controls img:nth-child(3)");
let previousBtn = document.querySelector(".controls img:nth-child(1)");

nextBtn.addEventListener("click", () => {
    if (currentSongIndex < songs.length - 1) {
        currentSongIndex++;
    } else {
        currentSongIndex = 0;
    }

    playSong(currentSongIndex);
});

previousBtn.addEventListener("click", () => {
    if (currentSongIndex > 0) {
        currentSongIndex--;
    } else {
        currentSongIndex = songs.length - 1;
    }

    playSong(currentSongIndex);
});

let volumeBar = document.querySelector(".volume input");
let volumeBtn = document.querySelector(".volume img");
let previousVolume = 0.5;
volumeBtn.addEventListener("click", () => {

    if (audio.volume > 0) {
        previousVolume = audio.volume;
        audio.volume = 0;
        volumeBar.value = 0;
        volumeBtn.src = "Assets/mute.svg"
    }
    else {
        audio.volume = previousVolume;
        volumeBar.value = previousVolume * 100;
        volumeBtn.src = "Assets/volume.svg"
    }

});

volumeBar.addEventListener("input", () => {

    audio.volume = volumeBar.value / 100;
    localStorage.setItem("volume", audio.volume);

    if (audio.volume === 0) {
        volumeBtn.src = "Assets/mute.svg";
    }
    else {
        volumeBtn.src = "Assets/volume.svg";
    }

});

let savedSongIndex = localStorage.getItem("currentSongIndex");

if (savedSongIndex !== null) {

    currentSongIndex = Number(savedSongIndex);

    let savedSong = songs[currentSongIndex];

    songPoster.src = savedSong.poster;
    songName.innerText = savedSong.name;
    artistName.innerText = savedSong.artist;

    audio.src = savedSong.audio;

    playBtn.src = "Assets/play.svg";
}

let savedVolume = localStorage.getItem("volume");

if (savedVolume !== null) {
    audio.volume = Number(savedVolume);
    volumeBar.value = Number(savedVolume) * 100;
    if (audio.volume === 0) {
        volumeBtn.src = "Assets/mute.svg";
    } else {
        volumeBtn.src = "Assets/volume.svg";
    }
}