function Song(title, artist, src) {
    this.title = title;
    this.artist = artist;
    this.src = src;
}

Song.prototype.getInfo = function () {
    return `${this.title} - ${this.artist}`;
};

function Playlist(name) {
    this.name = name;
    this.songs = [];
    this.currentSong = null;
    this.audio = new Audio();
}

Playlist.prototype.addSong = function (song) {
    this.songs.push(song);
};

Playlist.prototype.selectSong = function (song) {
    this.currentSong = song;
    this.audio.src = song.src;

    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;

    this.audio.play();
    playBtn.textContent = "⏸ Pause";
};

Playlist.prototype.playPause = function () {
    if (!this.currentSong) return;

    if (this.audio.paused) {
        this.audio.play();
        playBtn.textContent = "⏸ Pause";
    } else {
        this.audio.pause();
        playBtn.textContent = "▶ Play";
    }
};

const playlist = new Playlist("My Playlist");

playlist.addSong(
    new Song(
        "Dance Playful Night",
        "Alex Zavesa",
        "alexzavesa-dance-playful-night-510786.mp3"
    )
);

playlist.addSong(
    new Song(
        "Medicine",
        "Gvidon",
        "gvidon-gvidon-medicine-364031.mp3"
    )
);

playlist.addSong(
    new Song(
        "Water Afro Pop",
        "Kontraa",
        "kontraa-water-afro-pop-music-445661 (1).mp3"
    )
);

playlist.addSong(
    new Song(
        "Dance Remix",
        "Alex Zavesa",
        "alexzavesa-dance-playful-night-510786.mp3"
    )
);

playlist.addSong(
    new Song(
        "Medicine Remix",
        "Gvidon",
        "gvidon-gvidon-medicine-364031.mp3"
    )
);

const playlistContainer = document.getElementById("playlist");
const songTitle = document.getElementById("songTitle");
const songArtist = document.getElementById("songArtist");
const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const currentTime = document.getElementById("currentTime");
const totalTime = document.getElementById("totalTime");
const progressFill = document.getElementById("progressFill");

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function renderPlaylist() {
    playlistContainer.innerHTML = "";

    playlist.songs.forEach(song => {
        const songElement = document.createElement("div");
        songElement.className = "song";

        songElement.innerHTML = `
            <h4>${song.title}</h4>
            <p>${song.artist}</p>
        `;

        songElement.addEventListener("click", () => {
            playlist.selectSong(song);
        });

        playlistContainer.appendChild(songElement);
    });
}

playBtn.addEventListener("click", () => {
    playlist.playPause();
});

pauseBtn.addEventListener("click", () => {
    playlist.audio.pause();
    playBtn.textContent = "▶ Play";
});

playlist.audio.addEventListener("loadedmetadata", () => {
    totalTime.textContent = formatTime(playlist.audio.duration);
});

playlist.audio.addEventListener("timeupdate", () => {
    currentTime.textContent = formatTime(playlist.audio.currentTime);

    const progress =
        (playlist.audio.currentTime / playlist.audio.duration) * 100 || 0;

    progressFill.style.width = progress + "%";
});

playlist.audio.addEventListener("ended", () => {
    const currentIndex = playlist.songs.indexOf(playlist.currentSong);

    if (currentIndex < playlist.songs.length - 1) {
        playlist.selectSong(playlist.songs[currentIndex + 1]);
    } else {
        playBtn.textContent = "▶ Play";
    }
});

renderPlaylist();

if (playlist.songs.length > 0) {
    playlist.currentSong = playlist.songs[0];
    songTitle.textContent = playlist.currentSong.title;
    songArtist.textContent = playlist.currentSong.artist;
}