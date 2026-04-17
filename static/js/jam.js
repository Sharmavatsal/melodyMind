// Jam Session - Real-time Synced Listening
// Uses Socket.IO for WebSocket communication

let socket = null;
let currentRoom = null;
let currentNickname = null;
let isHost = false;
let jamAudio = null;

// Initialize on page load
(function initJamSession() {
    jamAudio = document.getElementById('jamAudio');
    
    // Connect to Socket.IO
    socket = io();
    
    // Setup socket event listeners
    setupSocketListeners();
    
    // Load available songs for host
    loadAvailableSongs();
    
    // Setup audio event listeners
    setupAudioListeners();
    
    // Setup chat enter key
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
    
    console.log('🎵 Jam Session initialized');
})();

function setupSocketListeners() {
    // Room created
    socket.on('room_created', (data) => {
        currentRoom = data.room_code;
        currentNickname = data.nickname;
        isHost = data.is_host;
        
        showJamRoom();
        updateRoomInfo();
        addChatMessage('System', `Room ${currentRoom} created! Share this code with friends.`, 'system');
    });
    
    // Room joined
    socket.on('room_joined', (data) => {
        currentRoom = data.room_code;
        currentNickname = data.nickname;
        isHost = data.is_host;
        
        showJamRoom();
        updateRoomInfo();
        updateParticipants(data.users);
        
        // Load current song if any
        if (data.current_song) {
            loadSongInPlayer(data.current_song);
            if (data.state.playing) {
                jamAudio.currentTime = data.state.currentTime;
                jamAudio.play();
            }
        }
        
        addChatMessage('System', `Joined room ${currentRoom}`, 'system');
    });
    
    // User joined
    socket.on('user_joined', (data) => {
        updateParticipants(data.users);
        addChatMessage('System', `${data.nickname} joined the jam`, 'system');
    });
    
    // User left
    socket.on('user_left', (data) => {
        updateParticipants(data.users);
        addChatMessage('System', `${data.nickname} left the jam`, 'system');
    });
    
    // Host changed
    socket.on('host_changed', (data) => {
        updateParticipants(data.users);
        addChatMessage('System', `${data.new_host} is now the host`, 'system');
        
        // Check if we're the new host
        if (data.new_host === currentNickname) {
            isHost = true;
            updateRoomInfo();
        }
    });
    
    // Sync play
    socket.on('sync_play', (data) => {
        jamAudio.currentTime = data.currentTime;
        jamAudio.play();
        updatePlayPauseButton(true);
    });
    
    // Sync pause
    socket.on('sync_pause', (data) => {
        jamAudio.currentTime = data.currentTime;
        jamAudio.pause();
        updatePlayPauseButton(false);
    });
    
    // Sync seek
    socket.on('sync_seek', (data) => {
        jamAudio.currentTime = data.currentTime;
    });
    
    // Sync song change
    socket.on('sync_song_change', (data) => {
        loadSongInPlayer(data.song);
        jamAudio.play();
    });
    
    // Chat message
    socket.on('chat_message', (data) => {
        addChatMessage(data.nickname, data.message, 'user', data.timestamp);
    });
    
    // Error
    socket.on('error', (data) => {
        alert(data.message);
    });
}

function setupAudioListeners() {
    // Update progress bar
    jamAudio.addEventListener('timeupdate', () => {
        if (jamAudio.duration) {
            const progress = (jamAudio.currentTime / jamAudio.duration) * 100;
            const progressFill = document.getElementById('jamProgressFill');
            if (progressFill) {
                progressFill.style.width = progress + '%';
            }
            
            const currentTimeEl = document.getElementById('jamCurrentTime');
            const durationEl = document.getElementById('jamDuration');
            if (currentTimeEl) currentTimeEl.textContent = formatTime(jamAudio.currentTime);
            if (durationEl) durationEl.textContent = formatTime(jamAudio.duration);
        }
    });
    
    // Song ended
    jamAudio.addEventListener('ended', () => {
        updatePlayPauseButton(false);
    });
    
    // Progress bar click (host only)
    const progressBar = document.getElementById('jamProgressBar');
    if (progressBar) {
        progressBar.addEventListener('click', (e) => {
            if (!isHost) return;
            
            const rect = progressBar.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            const newTime = percent * jamAudio.duration;
            
            jamAudio.currentTime = newTime;
            
            // Emit seek event
            socket.emit('seek', {
                room_code: currentRoom,
                currentTime: newTime
            });
        });
    }
}

function createRoom() {
    const nickname = document.getElementById('nicknameInput').value.trim();
    
    if (!nickname) {
        alert('Please enter a nickname');
        return;
    }
    
    socket.emit('create_room', { nickname });
}

function joinRoom() {
    const nickname = document.getElementById('nicknameInput').value.trim();
    const roomCode = document.getElementById('roomCodeInput').value.trim().toUpperCase();
    
    if (!nickname) {
        alert('Please enter a nickname');
        return;
    }
    
    if (!roomCode || roomCode.length !== 6) {
        alert('Please enter a valid 6-digit room code');
        return;
    }
    
    socket.emit('join_room', { nickname, room_code: roomCode });
}

function leaveRoom() {
    if (!currentRoom) return;
    
    socket.emit('leave_room', { room_code: currentRoom });
    
    // Reset state
    currentRoom = null;
    currentNickname = null;
    isHost = false;
    
    // Stop audio
    jamAudio.pause();
    jamAudio.src = '';
    
    // Show join screen
    document.getElementById('jamRoom').style.display = 'none';
    document.getElementById('joinScreen').style.display = 'block';
}

function showJamRoom() {
    document.getElementById('joinScreen').style.display = 'none';
    document.getElementById('jamRoom').style.display = 'block';
}

function updateRoomInfo() {
    const roomCodeDisplay = document.getElementById('roomCodeDisplay');
    const userNickname = document.getElementById('userNickname');
    const hostBadge = document.getElementById('hostBadge');
    const guestBadge = document.getElementById('guestBadge');
    const jamControls = document.getElementById('jamControls');
    const jamSongSelector = document.getElementById('jamSongSelector');
    
    if (roomCodeDisplay) roomCodeDisplay.textContent = `Room: ${currentRoom}`;
    if (userNickname) userNickname.textContent = currentNickname;
    
    if (isHost) {
        if (hostBadge) hostBadge.style.display = 'inline-block';
        if (guestBadge) guestBadge.style.display = 'none';
        if (jamControls) jamControls.style.opacity = '1';
        if (jamSongSelector) jamSongSelector.style.display = 'block';
    } else {
        if (hostBadge) hostBadge.style.display = 'none';
        if (guestBadge) guestBadge.style.display = 'inline-block';
        if (jamControls) jamControls.style.opacity = '0.5';
        if (jamSongSelector) jamSongSelector.style.display = 'none';
    }
}

function updateParticipants(users) {
    const participantsList = document.getElementById('participantsList');
    const participantCount = document.getElementById('participantCount');
    
    if (!participantsList || !participantCount) return;
    
    participantCount.textContent = users.length;
    
    participantsList.innerHTML = users.map(user => `
        <div class="participant-item">
            <i class="fas fa-user"></i> ${user}
        </div>
    `).join('');
}

function togglePlayPause() {
    if (!isHost) {
        alert('Only the host can control playback');
        return;
    }
    
    if (jamAudio.paused) {
        jamAudio.play();
        socket.emit('play', {
            room_code: currentRoom,
            currentTime: jamAudio.currentTime
        });
        updatePlayPauseButton(true);
    } else {
        jamAudio.pause();
        socket.emit('pause', {
            room_code: currentRoom,
            currentTime: jamAudio.currentTime
        });
        updatePlayPauseButton(false);
    }
}

function updatePlayPauseButton(playing) {
    const btn = document.getElementById('jamPlayPauseBtn');
    if (btn) {
        const icon = btn.querySelector('i');
        if (icon) {
            icon.className = playing ? 'fas fa-pause' : 'fas fa-play';
        }
    }
}

async function loadAvailableSongs() {
    try {
        const response = await fetch('/api/songs');
        const songs = await response.json();
        
        const songList = document.getElementById('jamSongList');
        if (!songList) return;
        
        if (songs.length === 0) {
            songList.innerHTML = '<p style="color: #b3b3b3;">No songs available. Upload some first!</p>';
            return;
        }
        
        songList.innerHTML = songs.map(song => `
            <div class="jam-song-item" onclick="selectSong(${song.id}, '${song.title.replace(/'/g, "\\'")}', '${song.artist.replace(/'/g, "\\'")}', '${song.file_path}')">
                <i class="fas fa-music"></i>
                <div class="jam-song-item-info">
                    <strong>${song.title}</strong>
                    <span>${song.artist}</span>
                </div>
            </div>
        `).join('');
        
    } catch (error) {
        console.error('Error loading songs:', error);
    }
}

function selectSong(id, title, artist, filePath) {
    if (!isHost) {
        alert('Only the host can change songs');
        return;
    }
    
    const song = { id, title, artist, file_path: filePath };
    
    loadSongInPlayer(song);
    jamAudio.play();
    
    // Emit song change
    socket.emit('song_change', {
        room_code: currentRoom,
        song: song
    });
}

function loadSongInPlayer(song) {
    const jamSongTitle = document.getElementById('jamSongTitle');
    const jamSongArtist = document.getElementById('jamSongArtist');
    
    if (jamSongTitle) jamSongTitle.textContent = song.title;
    if (jamSongArtist) jamSongArtist.textContent = song.artist;
    
    let audioPath = song.file_path;
    if (!audioPath.startsWith('/')) {
        audioPath = '/' + audioPath;
    }
    
    jamAudio.src = audioPath;
    jamAudio.load();
}

function sendChatMessage() {
    const chatInput = document.getElementById('chatInput');
    if (!chatInput) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    socket.emit('chat_message', {
        room_code: currentRoom,
        message: message
    });
    
    chatInput.value = '';
}

function addChatMessage(nickname, message, type = 'user', timestamp = null) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    const time = timestamp || new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    
    const messageEl = document.createElement('div');
    messageEl.className = `chat-message ${type}`;
    
    if (type === 'system') {
        messageEl.innerHTML = `
            <span class="chat-time">${time}</span>
            <span class="chat-text">${message}</span>
        `;
    } else {
        messageEl.innerHTML = `
            <span class="chat-time">${time}</span>
            <strong>${nickname}:</strong> ${message}
        `;
    }
    
    chatMessages.appendChild(messageEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

console.log('🎵 Jam Session script loaded');
