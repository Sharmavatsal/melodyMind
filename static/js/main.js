// Global function to display songs
function displaySongs(songs, containerId) {
    const container = document.getElementById(containerId);
    
    console.log('displaySongs called with', songs.length, 'songs for container:', containerId);
    
    if (songs.length === 0) {
        container.innerHTML = '<p style="color: #b3b3b3;">No songs found</p>';
        return;
    }
    
    // Set playlist for player
    if (typeof setPlaylist === 'function') {
        setPlaylist(songs);
        console.log('Playlist set with', songs.length, 'songs');
    } else {
        console.error('setPlaylist function not found!');
    }
    
    container.innerHTML = songs.map((song, index) => `
        <div class="song-card">
            <div class="album-art">
                <i class="fas fa-music"></i>
                <button class="play-btn" onclick="event.stopPropagation(); playFromList(${index})">
                    <i class="fas fa-play"></i>
                </button>
            </div>
            <h3>${song.title}</h3>
            <p><i class="fas fa-user"></i> ${song.artist}</p>
            <p><i class="fas fa-tag"></i> ${song.genre || 'Unknown'}</p>
            <div class="song-actions">
                <button class="action-btn" onclick="event.stopPropagation(); playFromList(${index})" title="Play">
                    <i class="fas fa-play"></i>
                </button>
                <button class="action-btn" onclick="event.stopPropagation(); addToQueue(window.currentPlaylist[${index}])" title="Add to Queue">
                    <i class="fas fa-list-ul"></i>
                </button>
                <button class="action-btn" onclick="event.stopPropagation(); downloadSong(${song.id})" title="Download">
                    <i class="fas fa-download"></i>
                </button>
                <button class="action-btn delete-btn" onclick="event.stopPropagation(); deleteSong(${song.id}, '${song.title.replace(/'/g, "\\'")}', '${containerId}')" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    console.log('Songs displayed successfully');
}

function playFromList(index) {
    const songs = window.currentPlaylist || [];
    console.log('playFromList called with index:', index);
    console.log('Current playlist:', songs);
    
    if (songs[index]) {
        console.log('Playing song:', songs[index]);
        playSong(songs[index]);
        window.currentIndex = index;
    } else {
        console.error('Song not found at index:', index);
    }
}

function downloadSong(songId) {
    window.location.href = `/api/songs/${songId}/download`;
}

async function deleteSong(songId, songTitle, containerId) {
    if (!confirm(`Are you sure you want to delete "${songTitle}"?\n\nThis will permanently remove the song and its file.`)) {
        return;
    }
    
    try {
        const response = await fetch(`/api/songs/${songId}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            alert('Song deleted successfully!');
            
            // Reload the song list
            if (containerId === 'recommendations') {
                loadRecommendations();
            } else if (containerId === 'library') {
                loadLibrary();
            } else {
                // Reload current page
                location.reload();
            }
        } else {
            alert('Error deleting song: ' + (data.error || 'Unknown error'));
        }
    } catch (error) {
        alert('Error deleting song: ' + error.message);
        console.error('Delete error:', error);
    }
}

// Helper function to reload library (for library page)
async function loadLibrary() {
    try {
        const response = await fetch('/api/songs');
        const songs = await response.json();
        displaySongs(songs, 'library');
    } catch (error) {
        console.error('Error loading library:', error);
    }
}
