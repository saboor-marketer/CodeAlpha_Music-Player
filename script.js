// DOM Elements
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progress = document.querySelector('.progress');
const progressContainer = document.querySelector('.progress-bar');
const songTitle = document.getElementById('song-title');
const artist = document.getElementById('artist');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeControl = document.getElementById('volume');
const playlistEl = document.getElementById('playlist');

// Music playlist
const songs = [
    {
        title: 'Blinding Lights',
        artist: 'The Weeknd',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
    },
    {
        title: 'Save Your Tears',
        artist: 'The Weeknd',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
    },
    {
        title: 'Starboy',
        artist: 'The Weeknd ft. Daft Punk',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
    },
    {
        title: 'After Hours',
        artist: 'The Weeknd',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'
    },
    {
        title: 'Die For You',
        artist: 'The Weeknd',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3'
    }
];

// Keep track of songs
let songIndex = 0;
let isPlaying = false;

/**
 * Initialize the music player
 */
function initPlayer() {
    // Load first song
    loadSong(songs[songIndex]);
    
    // Create playlist
    renderPlaylist();
}

/**
 * Load song into audio element
 * @param {Object} song - The song object to load
 */
function loadSong(song) {
    songTitle.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.src;
    
    // Update active song in playlist
    updateActiveSong();
}

/**
 * Play the current song
 */
function playSong() {
    isPlaying = true;
    const playIcon = playBtn.querySelector('i');
    playIcon.classList.remove('fa-play');
    playIcon.classList.add('fa-pause');
    audio.play().catch(error => {
        console.error('Error playing song:', error);
    });
}

/**
 * Pause the current song
 */
function pauseSong() {
    isPlaying = false;
    const playIcon = playBtn.querySelector('i');
    playIcon.classList.remove('fa-pause');
    playIcon.classList.add('fa-play');
    audio.pause();
}

/**
 * Play the previous song in the playlist
 */
function prevSong() {
    songIndex = songIndex > 0 ? songIndex - 1 : songs.length - 1;
    loadSong(songs[songIndex]);
    if (isPlaying) {
        playSong();
    }
}

/**
 * Play the next song in the playlist
 */
function nextSong() {
    songIndex = songIndex < songs.length - 1 ? songIndex + 1 : 0;
    loadSong(songs[songIndex]);
    if (isPlaying) {
        playSong();
    }
}

/**
 * Update the progress bar and time display
 * @param {Event} e - The timeupdate event
 */
function updateProgress(e) {
    if (!isPlaying) return;

    const { duration, currentTime } = e.srcElement;
    const isDurationValid = Number.isFinite(duration) && !Number.isNaN(duration);
    
    // Update progress bar width
    const progressPercent = isDurationValid ? (currentTime / duration) * 100 : 0;
    progress.style.width = `${progressPercent}%`;
    
    // Format time helper function
    const formatTime = (time) => {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };
    
    // Update duration display if valid
    if (isDurationValid) {
        durationEl.textContent = formatTime(duration);
    }
    
    // Always update current time (defaults to 0 if invalid)
    currentTimeEl.textContent = formatTime(currentTime);
}

/**
 * Set the progress bar position based on click
 * @param {MouseEvent} e - The click event
 */
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration || 0;
    
    if (duration > 0) {
        audio.currentTime = (clickX / width) * duration;
    }
}

/**
 * Set the volume level
 */
function setVolume() {
    const volume = parseFloat(this.value);
    if (!Number.isNaN(volume) && volume >= 0 && volume <= 1) {
        audio.volume = volume;
    }
}

/**
 * Render the playlist
 */
function renderPlaylist() {
    if (!playlistEl) return;
    
    playlistEl.innerHTML = '';
    
    songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.textContent = `${index + 1}. ${song.title} - ${song.artist}`;
        li.setAttribute('data-index', index.toString());
        
        if (index === songIndex) {
            li.classList.add('playing');
        }
        
        li.addEventListener('click', () => {
            const newIndex = parseInt(li.getAttribute('data-index'), 10);
            if (!Number.isNaN(newIndex) && newIndex >= 0 && newIndex < songs.length) {
                songIndex = newIndex;
                loadSong(songs[songIndex]);
                if (!isPlaying) {
                    playSong();
                } else {
                    // If already playing, just update the UI
                    updateActiveSong();
                }
            }
        });
        
        playlistEl.appendChild(li);
    });
}

/**
 * Update the active song in the playlist UI
 */
function updateActiveSong() {
    const playlistItems = document.querySelectorAll('#playlist li');
    if (!playlistItems.length) return;
    
    playlistItems.forEach((item, index) => {
        if (index === songIndex) {
            item.classList.add('playing');
            // Scroll into view if needed
            item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            item.classList.remove('playing');
        }
    });
}

// Event Listeners
if (playBtn) {
    playBtn.addEventListener('click', () => (isPlaying ? pauseSong() : playSong()));
}

if (prevBtn) {
    prevBtn.addEventListener('click', prevSong);
}

if (nextBtn) {
    nextBtn.addEventListener('click', nextSong);
}

if (audio) {
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', nextSong);
}

if (progressContainer) {
    progressContainer.addEventListener('click', setProgress);
}

if (volumeControl) {
    volumeControl.addEventListener('input', setVolume);
}

// Initialize player when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    initPlayer();
});

// Keyboard controls
document.addEventListener('keydown', (e) => {
    // Only handle keyboard events if not focused on input elements
    if (document.activeElement.tagName === 'INPUT') return;
    
    switch (e.code) {
        case 'Space':
            e.preventDefault();
            isPlaying ? pauseSong() : playSong();
            break;
        case 'ArrowLeft':
            e.preventDefault();
            if (audio) {
                audio.currentTime = Math.max(0, audio.currentTime - 5);
            }
            break;
        case 'ArrowRight':
            e.preventDefault();
            if (audio) {
                audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 5);
            }
            break;
        case 'ArrowUp':
            e.preventDefault();
            if (volumeControl) {
                const newVolume = Math.min(1, parseFloat(volumeControl.value) + 0.1);
                volumeControl.value = newVolume;
                audio.volume = newVolume;
            }
            break;
        case 'ArrowDown':
            e.preventDefault();
            if (volumeControl) {
                const newVolume = Math.max(0, parseFloat(volumeControl.value) - 0.1);
                volumeControl.value = newVolume;
                audio.volume = newVolume;
            }
            break;
        default:
            break;
    }
});
