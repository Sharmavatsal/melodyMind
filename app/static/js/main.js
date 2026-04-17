// MelodyMind - Main JavaScript

// Global audio player
let currentAudio = null;

// Play song function
function playSong(songId, filePath) {
    // Stop current audio if playing
    if (currentAudio) {
        currentAudio.pause();
    }
    
    // Create new audio element
    currentAudio = new Audio(filePath);
    currentAudio.play();
    
    // Record play in history
    fetch(`/api/play/${songId}`, { method: 'POST' });
}

// Download song function
function downloadSong(songId) {
    window.location.href = `/api/download/${songId}`;
}

// Create playlist function
async function createPlaylist() {
    const name = prompt('Enter playlist name:');
    if (!name) return;
    
    try {
        const response = await fetch('/api/create-playlist', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, song_ids: [] })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('Playlist created successfully!');
            window.location.href = `/playlist/${data.playlist_id}`;
        }
    } catch (error) {
        alert('Error creating playlist: ' + error.message);
    }
}

// Add song to playlist
async function addToPlaylist(songId) {
    const playlistId = prompt('Enter playlist ID:');
    if (!playlistId) return;
    
    try {
        const response = await fetch('/api/add-to-playlist', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ playlist_id: playlistId, song_id: songId })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('Song added to playlist!');
        }
    } catch (error) {
        alert('Error adding song: ' + error.message);
    }
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    console.log('MelodyMind initialized');
    
    // Add active class to current nav link
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });
});
