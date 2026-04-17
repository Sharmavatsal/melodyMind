from flask import Flask, render_template, request, jsonify, send_file, session
from flask_socketio import SocketIO, emit, join_room, leave_room, rooms
from werkzeug.utils import secure_filename
import os
from datetime import datetime
from database import Database
from models.genre_detector import GenreDetector
from models.recommender import MusicRecommender
import uuid
import random
import string

app = Flask(__name__)
app.secret_key = 'melodymind_secret_key_2024'
socketio = SocketIO(app, cors_allowed_origins="*", async_mode='eventlet')

# Use absolute path for uploads
BASEDIR = os.path.abspath(os.path.dirname(__file__))
app.config['UPLOAD_FOLDER'] = os.path.join(BASEDIR, 'static', 'uploads')
app.config['MAX_CONTENT_LENGTH'] = 50 * 1024 * 1024  # 50MB max file size
app.config['ALLOWED_EXTENSIONS'] = {'mp3', 'wav'}

os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
print(f"Upload folder: {app.config['UPLOAD_FOLDER']}")

db = Database()
genre_detector = GenreDetector()
recommender = MusicRecommender(db)

# Jam session storage
jam_rooms = {}  # {room_code: {'host': sid, 'users': {sid: nickname}, 'current_song': {}, 'state': {}}}

def generate_room_code():
    """Generate a random 6-character room code"""
    return ''.join(random.choices(string.ascii_uppercase + string.digits, k=6))

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in app.config['ALLOWED_EXTENSIONS']

def get_user_id():
    if 'user_id' not in session:
        session['user_id'] = str(uuid.uuid4())
    return session['user_id']

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/library')
def library():
    return render_template('library.html')

@app.route('/playlists')
def playlists():
    return render_template('playlists.html')

@app.route('/mood-generator')
def mood_generator():
    return render_template('mood_generator.html')

@app.route('/guitar-tuner')
def guitar_tuner():
    return render_template('guitar_tuner.html')

@app.route('/virtual-piano')
def virtual_piano():
    return render_template('virtual_piano.html')

@app.route('/jam')
def jam_session():
    return render_template('jam.html')

@app.route('/test-player')
def test_player():
    return render_template('test_player.html')

# API Routes
@app.route('/api/songs', methods=['GET'])
def get_songs():
    songs = db.get_all_songs()
    return jsonify(songs)

@app.route('/api/songs/upload', methods=['POST'])
def upload_song():
    try:
        print("=== Upload started ===")
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400
        
        file = request.files['file']
        print(f"File received: {file.filename}")
        
        if file.filename == '' or not allowed_file(file.filename):
            return jsonify({'error': 'Invalid file'}), 400
        
        title = request.form.get('title', '')
        artist = request.form.get('artist', '')
        genre = request.form.get('genre', '')
        
        print(f"Title: {title}, Artist: {artist}, Genre: {genre}")
        
        if not title or not artist:
            return jsonify({'error': 'Title and artist are required'}), 400
        
        filename = secure_filename(file.filename)
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
        filename = f"{timestamp}_{filename}"
        
        # Save to absolute path
        absolute_filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        
        # Store relative path for web access (relative to static folder)
        relative_filepath = f"static/uploads/{filename}"
        
        # Ensure upload directory exists
        os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
        
        # Save file
        file.save(absolute_filepath)
        print(f"File saved to: {absolute_filepath}")
        
        # Verify file exists
        if not os.path.exists(absolute_filepath):
            print(f"ERROR: File not found after save: {absolute_filepath}")
            return jsonify({'error': 'File save failed'}), 500
        
        print(f"File verified, size: {os.path.getsize(absolute_filepath)} bytes")
        
        # Auto-detect genre if not provided
        if not genre:
            try:
                print("Detecting genre...")
                genre = genre_detector.detect_genre(absolute_filepath)
                print(f"Genre detected: {genre}")
            except Exception as e:
                print(f"Genre detection error: {e}")
                genre = 'Unknown'
        
        # Add to database with relative path
        print(f"Adding to database with path: {relative_filepath}")
        song_id = db.add_song(title, artist, genre, relative_filepath)
        print(f"Song added to database with ID: {song_id}")
        
        # Verify it was added
        song = db.get_song(song_id)
        if not song:
            print(f"ERROR: Song not found in database after insert!")
            return jsonify({'error': 'Database insert failed'}), 500
        
        print(f"Song verified in database: {song}")
        print("=== Upload completed successfully ===")
        
        return jsonify({
            'success': True, 
            'song_id': song_id, 
            'detected_genre': genre,
            'file_path': relative_filepath
        })
        
    except Exception as e:
        print(f"=== Upload error: {e} ===")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/api/songs/<int:song_id>/play', methods=['POST'])
def play_song(song_id):
    user_id = get_user_id()
    db.record_play(song_id, user_id)
    return jsonify({'success': True})

@app.route('/api/songs/<int:song_id>/download')
def download_song(song_id):
    song = db.get_song(song_id)
    if song:
        return send_file(song['file_path'], as_attachment=True)
    return jsonify({'error': 'Song not found'}), 404

@app.route('/api/songs/<int:song_id>', methods=['DELETE'])
def delete_song(song_id):
    try:
        song = db.get_song(song_id)
        if not song:
            return jsonify({'error': 'Song not found'}), 404
        
        # Delete the physical file
        file_path = song['file_path']
        if os.path.exists(file_path):
            os.remove(file_path)
            print(f"Deleted file: {file_path}")
        
        # Delete from database
        db.delete_song(song_id)
        print(f"Deleted song ID {song_id} from database")
        
        return jsonify({'success': True, 'message': 'Song deleted successfully'})
    except Exception as e:
        print(f"Error deleting song: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/recommendations')
def get_recommendations():
    user_id = get_user_id()
    recommendations = recommender.get_recommendations(user_id)
    return jsonify(recommendations)

@app.route('/api/mood-playlist', methods=['POST'])
def generate_mood_playlist():
    mood = request.json.get('mood', '').lower()
    songs = db.get_songs_by_mood(mood)
    return jsonify(songs)

@app.route('/api/playlists', methods=['GET', 'POST'])
def handle_playlists():
    if request.method == 'GET':
        playlists = db.get_all_playlists()
        return jsonify(playlists)
    else:
        name = request.json.get('name')
        mood_tag = request.json.get('mood_tag', '')
        playlist_id = db.create_playlist(name, mood_tag)
        return jsonify({'success': True, 'playlist_id': playlist_id})

@app.route('/api/playlists/<int:playlist_id>/songs', methods=['GET', 'POST'])
def handle_playlist_songs(playlist_id):
    if request.method == 'GET':
        songs = db.get_playlist_songs(playlist_id)
        return jsonify(songs)
    else:
        song_id = request.json.get('song_id')
        db.add_song_to_playlist(playlist_id, song_id)
        return jsonify({'success': True})

# ============================================
# JAM SESSION SOCKETIO EVENTS
# ============================================

@socketio.on('create_room')
def handle_create_room(data):
    """Create a new jam room"""
    nickname = data.get('nickname', 'Anonymous')
    room_code = generate_room_code()
    
    # Ensure unique room code
    while room_code in jam_rooms:
        room_code = generate_room_code()
    
    # Create room
    jam_rooms[room_code] = {
        'host': request.sid,
        'users': {request.sid: nickname},
        'current_song': None,
        'state': {
            'playing': False,
            'currentTime': 0
        }
    }
    
    join_room(room_code)
    
    emit('room_created', {
        'room_code': room_code,
        'nickname': nickname,
        'is_host': True
    })
    
    print(f"✅ Room {room_code} created by {nickname}")

@socketio.on('join_room')
def handle_join_room(data):
    """Join an existing jam room"""
    room_code = data.get('room_code', '').upper()
    nickname = data.get('nickname', 'Anonymous')
    
    if room_code not in jam_rooms:
        emit('error', {'message': 'Room not found'})
        return
    
    # Add user to room
    jam_rooms[room_code]['users'][request.sid] = nickname
    join_room(room_code)
    
    # Get current room state
    room = jam_rooms[room_code]
    is_host = request.sid == room['host']
    
    # Notify user they joined
    emit('room_joined', {
        'room_code': room_code,
        'nickname': nickname,
        'is_host': is_host,
        'users': list(room['users'].values()),
        'current_song': room['current_song'],
        'state': room['state']
    })
    
    # Notify others in room
    emit('user_joined', {
        'nickname': nickname,
        'users': list(room['users'].values())
    }, room=room_code, skip_sid=request.sid)
    
    print(f"✅ {nickname} joined room {room_code}")

@socketio.on('leave_room')
def handle_leave_room(data):
    """Leave a jam room"""
    room_code = data.get('room_code')
    
    if room_code not in jam_rooms:
        return
    
    room = jam_rooms[room_code]
    nickname = room['users'].get(request.sid, 'Unknown')
    
    # Remove user
    if request.sid in room['users']:
        del room['users'][request.sid]
    
    leave_room(room_code)
    
    # If host left, promote next user
    if request.sid == room['host'] and room['users']:
        new_host_sid = list(room['users'].keys())[0]
        room['host'] = new_host_sid
        new_host_nickname = room['users'][new_host_sid]
        
        emit('host_changed', {
            'new_host': new_host_nickname,
            'users': list(room['users'].values())
        }, room=room_code)
        
        print(f"👑 {new_host_nickname} is now host of room {room_code}")
    
    # Notify others
    emit('user_left', {
        'nickname': nickname,
        'users': list(room['users'].values())
    }, room=room_code)
    
    # Delete room if empty
    if not room['users']:
        del jam_rooms[room_code]
        print(f"🗑️ Room {room_code} deleted (empty)")
    
    print(f"👋 {nickname} left room {room_code}")

@socketio.on('disconnect')
def handle_disconnect():
    """Handle user disconnect"""
    # Find which room the user was in
    for room_code, room in list(jam_rooms.items()):
        if request.sid in room['users']:
            handle_leave_room({'room_code': room_code})
            break

@socketio.on('play')
def handle_play(data):
    """Host plays the song"""
    room_code = data.get('room_code')
    current_time = data.get('currentTime', 0)
    
    if room_code not in jam_rooms:
        return
    
    room = jam_rooms[room_code]
    
    # Only host can control playback
    if request.sid != room['host']:
        emit('error', {'message': 'Only host can control playback'})
        return
    
    room['state']['playing'] = True
    room['state']['currentTime'] = current_time
    
    # Broadcast to all in room
    emit('sync_play', {
        'currentTime': current_time
    }, room=room_code, include_self=False)
    
    print(f"▶️ Play in room {room_code} at {current_time}s")

@socketio.on('pause')
def handle_pause(data):
    """Host pauses the song"""
    room_code = data.get('room_code')
    current_time = data.get('currentTime', 0)
    
    if room_code not in jam_rooms:
        return
    
    room = jam_rooms[room_code]
    
    # Only host can control playback
    if request.sid != room['host']:
        emit('error', {'message': 'Only host can control playback'})
        return
    
    room['state']['playing'] = False
    room['state']['currentTime'] = current_time
    
    # Broadcast to all in room
    emit('sync_pause', {
        'currentTime': current_time
    }, room=room_code, include_self=False)
    
    print(f"⏸️ Pause in room {room_code} at {current_time}s")

@socketio.on('seek')
def handle_seek(data):
    """Host seeks to a position"""
    room_code = data.get('room_code')
    current_time = data.get('currentTime', 0)
    
    if room_code not in jam_rooms:
        return
    
    room = jam_rooms[room_code]
    
    # Only host can control playback
    if request.sid != room['host']:
        emit('error', {'message': 'Only host can control playback'})
        return
    
    room['state']['currentTime'] = current_time
    
    # Broadcast to all in room
    emit('sync_seek', {
        'currentTime': current_time
    }, room=room_code, include_self=False)
    
    print(f"⏩ Seek in room {room_code} to {current_time}s")

@socketio.on('song_change')
def handle_song_change(data):
    """Host changes the song"""
    room_code = data.get('room_code')
    song = data.get('song')
    
    if room_code not in jam_rooms:
        return
    
    room = jam_rooms[room_code]
    
    # Only host can control playback
    if request.sid != room['host']:
        emit('error', {'message': 'Only host can control playback'})
        return
    
    room['current_song'] = song
    room['state']['currentTime'] = 0
    room['state']['playing'] = True
    
    # Broadcast to all in room
    emit('sync_song_change', {
        'song': song
    }, room=room_code, include_self=False)
    
    print(f"🎵 Song changed in room {room_code} to {song.get('title', 'Unknown')}")

@socketio.on('chat_message')
def handle_chat_message(data):
    """Send chat message to room"""
    room_code = data.get('room_code')
    message = data.get('message', '')
    
    if room_code not in jam_rooms:
        return
    
    room = jam_rooms[room_code]
    nickname = room['users'].get(request.sid, 'Unknown')
    
    # Broadcast to all in room
    emit('chat_message', {
        'nickname': nickname,
        'message': message,
        'timestamp': datetime.now().strftime('%H:%M')
    }, room=room_code)
    
    print(f"💬 {nickname} in room {room_code}: {message}")

if __name__ == '__main__':
    socketio.run(app, debug=True, port=5000, host='0.0.0.0')
