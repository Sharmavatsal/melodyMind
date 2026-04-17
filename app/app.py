from flask import Flask, render_template, request, jsonify, send_file, redirect, url_for
import os
from werkzeug.utils import secure_filename
from database import get_db, init_db
from models.genre_detector import detector
from datetime import datetime
import sqlite3

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'static/uploads'
app.config['MAX_CONTENT_LENGTH'] = 50 * 1024 * 1024  # 50MB max file size
app.config['ALLOWED_EXTENSIONS'] = {'mp3', 'wav', 'ogg'}

# Initialize database
init_db()

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in app.config['ALLOWED_EXTENSIONS']

# ==================== ROUTES ====================

@app.route('/')
def index():
    """Home page with recommendations"""
    conn = get_db()
    
    # Get recently played songs
    recent_songs = conn.execute('''
        SELECT DISTINCT s.* FROM songs s
        JOIN play_history ph ON s.id = ph.song_id
        ORDER BY ph.played_at DESC
        LIMIT 10
    ''').fetchall()
    
    # Get recommendations based on listening history
    recommendations = get_recommendations()
    
    # Get all songs for library
    all_songs = conn.execute('SELECT * FROM songs ORDER BY upload_date DESC LIMIT 20').fetchall()
    
    conn.close()
    
    return render_template('index.html', 
                         recent_songs=recent_songs,
                         recommendations=recommendations,
                         all_songs=all_songs)

@app.route('/library')
def library():
    """Song library page"""
    conn = get_db()
    songs = conn.execute('SELECT * FROM songs ORDER BY upload_date DESC').fetchall()
    conn.close()
    return render_template('library.html', songs=songs)

@app.route('/playlists')
def playlists():
    """Playlists page"""
    conn = get_db()
    playlists = conn.execute('''
        SELECT p.*, COUNT(ps.song_id) as song_count
        FROM playlists p
        LEFT JOIN playlist_songs ps ON p.id = ps.playlist_id
        GROUP BY p.id
        ORDER BY p.created_date DESC
    ''').fetchall()
    conn.close()
    return render_template('playlists.html', playlists=playlists)

@app.route('/playlist/<int:playlist_id>')
def playlist_detail(playlist_id):
    """View specific playlist"""
    conn = get_db()
    playlist = conn.execute('SELECT * FROM playlists WHERE id = ?', (playlist_id,)).fetchone()
    songs = conn.execute('''
        SELECT s.* FROM songs s
        JOIN playlist_songs ps ON s.id = ps.song_id
        WHERE ps.playlist_id = ?
    ''', (playlist_id,)).fetchall()
    conn.close()
    return render_template('playlist_detail.html', playlist=playlist, songs=songs)

@app.route('/mood-generator')
def mood_generator():
    """Mood-based playlist generator"""
    return render_template('mood_generator.html')

@app.route('/guitar-tuner')
def guitar_tuner():
    """Guitar tuner page"""
    return render_template('guitar_tuner.html')

@app.route('/virtual-piano')
def virtual_piano():
    """Virtual piano page"""
    return render_template('virtual_piano.html')

# ==================== API ENDPOINTS ====================

@app.route('/api/upload', methods=['POST'])
def upload_song():
    """Upload a new song"""
    if 'file' not in request.files:
        return jsonify({'error': 'No file provided'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400
    
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        # Get metadata
        title = request.form.get('title', filename)
        artist = request.form.get('artist', 'Unknown')
        genre = request.form.get('genre', '')
        
        # Auto-detect genre if not provided
        if not genre:
            try:
                genre = detector.predict_genre(filepath)
            except:
                genre = 'unknown'
        
        # Save to database
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO songs (title, artist, genre, file_path)
            VALUES (?, ?, ?, ?)
        ''', (title, artist, genre, filepath))
        conn.commit()
        song_id = cursor.lastrowid
        conn.close()
        
        return jsonify({
            'success': True,
            'song_id': song_id,
            'genre': genre
        })
    
    return jsonify({'error': 'Invalid file type'}), 400

@app.route('/api/songs')
def get_songs():
    """Get all songs"""
    conn = get_db()
    songs = conn.execute('SELECT * FROM songs ORDER BY upload_date DESC').fetchall()
    conn.close()
    return jsonify([dict(song) for song in songs])

@app.route('/api/play/<int:song_id>', methods=['POST'])
def play_song(song_id):
    """Record song play in history"""
    conn = get_db()
    conn.execute('INSERT INTO play_history (song_id) VALUES (?)', (song_id,))
    conn.commit()
    conn.close()
    return jsonify({'success': True})

@app.route('/api/download/<int:song_id>')
def download_song(song_id):
    """Download a song"""
    conn = get_db()
    song = conn.execute('SELECT * FROM songs WHERE id = ?', (song_id,)).fetchone()
    conn.close()
    
    if song:
        return send_file(song['file_path'], as_attachment=True)
    return jsonify({'error': 'Song not found'}), 404

@app.route('/api/mood-playlist', methods=['POST'])
def generate_mood_playlist():
    """Generate playlist based on mood"""
    data = request.json
    mood = data.get('mood', '').lower()
    
    # Mood to genre/attribute mapping
    mood_map = {
        'happy': ['pop', 'electronic', 'dance'],
        'sad': ['blues', 'classical', 'jazz'],
        'energetic': ['rock', 'electronic', 'hip-hop'],
        'calm': ['classical', 'jazz', 'ambient'],
        'angry': ['rock', 'metal', 'punk'],
        'romantic': ['jazz', 'classical', 'pop']
    }
    
    genres = mood_map.get(mood, ['pop'])
    
    # Get songs matching mood
    conn = get_db()
    placeholders = ','.join('?' * len(genres))
    songs = conn.execute(f'''
        SELECT * FROM songs 
        WHERE genre IN ({placeholders})
        ORDER BY RANDOM()
        LIMIT 20
    ''', genres).fetchall()
    
    # Create playlist
    playlist_name = f"{mood.capitalize()} Vibes"
    cursor = conn.cursor()
    cursor.execute('''
        INSERT INTO playlists (name, mood_tag)
        VALUES (?, ?)
    ''', (playlist_name, mood))
    playlist_id = cursor.lastrowid
    
    # Add songs to playlist
    for song in songs:
        cursor.execute('''
            INSERT INTO playlist_songs (playlist_id, song_id)
            VALUES (?, ?)
        ''', (playlist_id, song['id']))
    
    conn.commit()
    conn.close()
    
    return jsonify({
        'success': True,
        'playlist_id': playlist_id,
        'songs': [dict(song) for song in songs]
    })

@app.route('/api/create-playlist', methods=['POST'])
def create_playlist():
    """Create a new playlist"""
    data = request.json
    name = data.get('name')
    song_ids = data.get('song_ids', [])
    
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('INSERT INTO playlists (name) VALUES (?)', (name,))
    playlist_id = cursor.lastrowid
    
    for song_id in song_ids:
        cursor.execute('''
            INSERT INTO playlist_songs (playlist_id, song_id)
            VALUES (?, ?)
        ''', (playlist_id, song_id))
    
    conn.commit()
    conn.close()
    
    return jsonify({'success': True, 'playlist_id': playlist_id})

@app.route('/api/recommendations')
def get_recommendations():
    """Get personalized recommendations"""
    conn = get_db()
    
    # Get user's most played genres
    top_genres = conn.execute('''
        SELECT s.genre, COUNT(*) as play_count
        FROM play_history ph
        JOIN songs s ON ph.song_id = s.id
        GROUP BY s.genre
        ORDER BY play_count DESC
        LIMIT 3
    ''').fetchall()
    
    if not top_genres:
        # Return random songs if no history
        songs = conn.execute('SELECT * FROM songs ORDER BY RANDOM() LIMIT 10').fetchall()
    else:
        # Get songs from top genres
        genres = [g['genre'] for g in top_genres]
        placeholders = ','.join('?' * len(genres))
        songs = conn.execute(f'''
            SELECT * FROM songs
            WHERE genre IN ({placeholders})
            AND id NOT IN (
                SELECT song_id FROM play_history
                WHERE played_at > datetime('now', '-7 days')
            )
            ORDER BY RANDOM()
            LIMIT 10
        ''', genres).fetchall()
    
    conn.close()
    return [dict(song) for song in songs]

if __name__ == '__main__':
    # Ensure upload folder exists
    os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
    app.run(debug=True, port=5000)
