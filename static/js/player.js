// Global Music Player
const audio = document.getElementById('globalAudio');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const volumeBar = document.getElementById('volumeBar');
const volumeFill = document.getElementById('volumeFill');
const volumeIcon = document.getElementById('volumeIcon');
const currentSongTitle = document.getElementById('currentSongTitle');
const currentSongArtist = document.getElementById('currentSongArtist');

let currentPlaylist = [];
let currentIndex = 0;
let isShuffled = false;
let repeatMode = 0; // 0: no repeat, 1: repeat all, 2: repeat one
let queue = []; // Song queue

// Load player state from localStorage on page load
function loadPlayerState() {
    const savedState = localStorage.getItem('playerState');
    if (savedState) {
        try {
            const state = JSON.parse(savedState);
            currentPlaylist = state.playlist || [];
            currentIndex = state.index || 0;
            queue = state.queue || [];
            isShuffled = state.isShuffled || false;
            repeatMode = state.repeatMode || 0;
            
            // Restore UI state
            if (isShuffled) shuffleBtn.style.color = '#1db954';
            updateRepeatButton();
            
            // Restore current song if exists
            if (currentPlaylist[currentIndex]) {
                const song = currentPlaylist[currentIndex];
                currentSongTitle.textContent = song.title;
                currentSongArtist.textContent = song.artist;
                
                let audioPath = song.file_path;
                if (!audioPath.startsWith('/')) {
                    audioPath = '/' + audioPath;
                }
                audio.src = audioPath;
                
                // Restore playback position
                if (state.currentTime) {
                    audio.currentTime = state.currentTime;
                }
                
                // Don't auto-play, just load
                audio.load();
            }
            
            console.log('Player state restored:', state);
        } catch (e) {
            console.error('Error loading player state:', e);
        }
    }
}

// Save player state to localStorage
function savePlayerState() {
    const state = {
        playlist: currentPlaylist,
        index: currentIndex,
        queue: queue,
        isShuffled: isShuffled,
        repeatMode: repeatMode,
        currentTime: audio.currentTime
    };
    localStorage.setItem('playerState', JSON.stringify(state));
}

// Save state periodically and on important events
setInterval(savePlayerState, 5000); // Save every 5 seconds
audio.addEventListener('timeupdate', () => {
    if (audio.currentTime > 0) {
        savePlayerState();
    }
});

// Load state on page load
loadPlayerState();

// Play song function
window.playSong = function(song, addToQueue = false) {
    if (addToQueue) {
        queue.push(song);
        console.log('Added to queue:', song.title);
        showNotification(`Added "${song.title}" to queue`);
        savePlayerState();
        return;
    }
    
    // Ensure the path starts with a forward slash for absolute URL
    let audioPath = song.file_path;
    if (!audioPath.startsWith('/')) {
        audioPath = '/' + audioPath;
    }
    
    console.log('Playing song:', song.title, 'Path:', audioPath);
    
    audio.src = audioPath;
    audio.load(); // Force reload
    audio.play().catch(err => {
        console.error('Error playing audio:', err);
        showNotification('Error playing song. Please check if the file exists.', 'error');
    });
    
    currentSongTitle.textContent = song.title;
    currentSongArtist.textContent = song.artist;
    
    playPauseBtn.querySelector('i').className = 'fas fa-pause';
    
    // Record play
    recordPlay(song.id);
    
    // Save state
    savePlayerState();
};

// Play/Pause
playPauseBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        playPauseBtn.querySelector('i').className = 'fas fa-pause';
    } else {
        audio.pause();
        playPauseBtn.querySelector('i').className = 'fas fa-play';
    }
});

// Update progress bar
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const progress = (audio.currentTime / audio.duration) * 100;
        progressFill.style.width = progress + '%';
        currentTimeEl.textContent = formatTime(audio.currentTime);
        durationEl.textContent = formatTime(audio.duration);
    }
});

// Seek
progressBar.addEventListener('click', (e) => {
    const rect = progressBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * audio.duration;
});

// Volume control
volumeBar.addEventListener('click', (e) => {
    const rect = volumeBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.volume = percent;
    volumeFill.style.width = (percent * 100) + '%';
    updateVolumeIcon(percent);
});

volumeIcon.addEventListener('click', () => {
    if (audio.volume > 0) {
        audio.dataset.prevVolume = audio.volume;
        audio.volume = 0;
        volumeFill.style.width = '0%';
        updateVolumeIcon(0);
    } else {
        const prevVolume = parseFloat(audio.dataset.prevVolume) || 0.7;
        audio.volume = prevVolume;
        volumeFill.style.width = (prevVolume * 100) + '%';
        updateVolumeIcon(prevVolume);
    }
});

function updateVolumeIcon(volume) {
    if (volume === 0) {
        volumeIcon.className = 'fas fa-volume-mute';
    } else if (volume < 0.5) {
        volumeIcon.className = 'fas fa-volume-down';
    } else {
        volumeIcon.className = 'fas fa-volume-up';
    }
}

// Next/Previous
nextBtn.addEventListener('click', () => {
    // Check queue first
    if (queue.length > 0) {
        const nextSong = queue.shift();
        playSong(nextSong);
        updateQueueBadge();
        savePlayerState();
    } else if (currentPlaylist.length > 0) {
        currentIndex = (currentIndex + 1) % currentPlaylist.length;
        playSong(currentPlaylist[currentIndex]);
    }
});

prevBtn.addEventListener('click', () => {
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
    } else if (currentPlaylist.length > 0) {
        currentIndex = (currentIndex - 1 + currentPlaylist.length) % currentPlaylist.length;
        playSong(currentPlaylist[currentIndex]);
    }
});

// Shuffle
shuffleBtn.addEventListener('click', () => {
    isShuffled = !isShuffled;
    shuffleBtn.style.color = isShuffled ? '#1db954' : '#b3b3b3';
});

// Repeat
repeatBtn.addEventListener('click', () => {
    repeatMode = (repeatMode + 1) % 3;
    updateRepeatButton();
    savePlayerState();
});

function updateRepeatButton() {
    if (repeatMode === 0) {
        repeatBtn.style.color = '#b3b3b3';
        repeatBtn.querySelector('i').className = 'fas fa-redo';
        repeatBtn.title = 'Repeat: Off';
    } else if (repeatMode === 1) {
        repeatBtn.style.color = '#1db954';
        repeatBtn.querySelector('i').className = 'fas fa-redo';
        repeatBtn.title = 'Repeat: All';
    } else {
        repeatBtn.style.color = '#1db954';
        repeatBtn.querySelector('i').className = 'fas fa-redo-alt';
        repeatBtn.title = 'Repeat: One';
    }
}

// Auto play next
audio.addEventListener('ended', () => {
    if (repeatMode === 2) {
        audio.play();
    } else if (currentPlaylist.length > 0) {
        if (repeatMode === 1 || currentIndex < currentPlaylist.length - 1) {
            nextBtn.click();
        }
    }
});

// Format time
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Set playlist
window.setPlaylist = function(songs, startIndex = 0) {
    currentPlaylist = songs;
    window.currentPlaylist = songs; // Also set on window for access from main.js
    currentIndex = startIndex;
    window.currentIndex = startIndex;
};

// Record play
async function recordPlay(songId) {
    try {
        await fetch(`/api/songs/${songId}/play`, {
            method: 'POST'
        });
    } catch (error) {
        console.error('Error recording play:', error);
    }
}

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
    // Don't trigger shortcuts if user is typing in an input field
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return;
    }
    
    switch(e.code) {
        case 'Space':
            e.preventDefault();
            playPauseBtn.click();
            break;
            
        case 'ArrowRight':
            e.preventDefault();
            if (e.shiftKey) {
                // Shift + Right Arrow: Next track
                nextBtn.click();
            } else {
                // Right Arrow: Seek forward 5 seconds
                audio.currentTime = Math.min(audio.currentTime + 5, audio.duration);
            }
            break;
            
        case 'ArrowLeft':
            e.preventDefault();
            if (e.shiftKey) {
                // Shift + Left Arrow: Previous track
                prevBtn.click();
            } else {
                // Left Arrow: Seek backward 5 seconds
                audio.currentTime = Math.max(audio.currentTime - 5, 0);
            }
            break;
            
        case 'ArrowUp':
            e.preventDefault();
            // Arrow Up: Volume up
            audio.volume = Math.min(audio.volume + 0.1, 1);
            volumeFill.style.width = (audio.volume * 100) + '%';
            updateVolumeIcon(audio.volume);
            break;
            
        case 'ArrowDown':
            e.preventDefault();
            // Arrow Down: Volume down
            audio.volume = Math.max(audio.volume - 0.1, 0);
            volumeFill.style.width = (audio.volume * 100) + '%';
            updateVolumeIcon(audio.volume);
            break;
            
        case 'KeyM':
            // M: Mute/Unmute
            volumeIcon.click();
            break;
            
        case 'KeyS':
            // S: Shuffle
            if (!e.ctrlKey && !e.metaKey) {
                shuffleBtn.click();
            }
            break;
            
        case 'KeyR':
            // R: Repeat
            if (!e.ctrlKey && !e.metaKey) {
                repeatBtn.click();
            }
            break;
    }
});

// Show keyboard shortcuts hint
console.log(`
🎹 Keyboard Shortcuts:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Space           - Play/Pause
→               - Seek forward 5s
←               - Seek backward 5s
Shift + →       - Next track
Shift + ←       - Previous track
↑               - Volume up
↓               - Volume down
M               - Mute/Unmute
S               - Toggle shuffle
R               - Toggle repeat
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`);


// Keyboard shortcuts help toggle
const keyboardHelpBtn = document.getElementById('keyboardHelpBtn');
const keyboardHint = document.getElementById('keyboardHint');

if (keyboardHelpBtn && keyboardHint) {
    keyboardHelpBtn.addEventListener('click', () => {
        keyboardHint.classList.toggle('show');
    });
    
    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (!keyboardHelpBtn.contains(e.target) && !keyboardHint.contains(e.target)) {
            keyboardHint.classList.remove('show');
        }
    });
}


// Add to queue function
window.addToQueue = function(song) {
    queue.push(song);
    showNotification(`Added "${song.title}" to queue (${queue.length} songs)`);
    savePlayerState();
};

// View queue function
window.viewQueue = function() {
    if (queue.length === 0) {
        showNotification('Queue is empty', 'info');
        return;
    }
    
    const queueList = queue.map((song, index) => 
        `${index + 1}. ${song.title} - ${song.artist}`
    ).join('\n');
    
    alert(`Queue (${queue.length} songs):\n\n${queueList}`);
};

// Clear queue function
window.clearQueue = function() {
    if (queue.length === 0) {
        showNotification('Queue is already empty', 'info');
        return;
    }
    
    if (confirm(`Clear ${queue.length} songs from queue?`)) {
        queue = [];
        savePlayerState();
        showNotification('Queue cleared', 'success');
    }
};

// Notification system
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}


// Update queue badge
function updateQueueBadge() {
    const badge = document.getElementById('queueCount');
    if (badge) {
        badge.textContent = queue.length;
        if (queue.length > 0) {
            badge.classList.add('active');
        } else {
            badge.classList.remove('active');
        }
    }
}

// Update badge on load and whenever queue changes
updateQueueBadge();

// Override addToQueue to update badge
const _originalAddToQueue = window.addToQueue;
window.addToQueue = function(song) {
    queue.push(song);
    showNotification(`Added "${song.title}" to queue (${queue.length} songs)`);
    savePlayerState();
    updateQueueBadge();
};

// Override clearQueue to update badge
const _originalClearQueue = window.clearQueue;
window.clearQueue = function() {
    if (queue.length === 0) {
        showNotification('Queue is already empty', 'info');
        return;
    }
    
    if (confirm(`Clear ${queue.length} songs from queue?`)) {
        queue = [];
        savePlayerState();
        updateQueueBadge();
        showNotification('Queue cleared', 'success');
    }
};
