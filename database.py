import sqlite3
from datetime import datetime
import os

class Database:
    def __init__(self, db_path='melodymind.db'):
        self.db_path = db_path
        self.init_db()
    
    def get_connection(self):
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        return conn
    
    def init_db(self):
        conn = self.get_connection()
        cursor = conn.cursor()
        
        # Songs table
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS songs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                artist TEXT NOT NULL,
                genre TEXT,
                mood_tag TEXT,
                file_path TEXT NOT NULL,
                upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        
        # Playlists table
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS playlists (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                mood_tag TEXT
            )
        ''')
        
        # Playlist songs junction table
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS playlist_songs (
                playlist_id INTEGER,
                song_id INTEGER,
                added_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (playlist_id) REFERENCES playlists(id),
                FOREIGN KEY (song_id) REFERENCES songs(id),
                PRIMARY KEY (playlist_id, song_id)
            )
        ''')
        
        # Play history table
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS play_history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                song_id INTEGER,
                user_id TEXT,
                played_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (song_id) REFERENCES songs(id)
            )
        ''')
        
        conn.commit()
        conn.close()
    
    def add_song(self, title, artist, genre, file_path, mood_tag=''):
        conn = self.get_connection()
        cursor = conn.cursor()
        cursor.execute(
            'INSERT INTO songs (title, artist, genre, file_path, mood_tag) VALUES (?, ?, ?, ?, ?)',
            (title, artist, genre, file_path, mood_tag)
        )
        song_id = cursor.lastrowid
        conn.commit()
        conn.close()
        return song_id
    
    def get_all_songs(self):
        conn = self.get_connection()
        cursor = conn.cursor()
        cursor.execute('SELECT * FROM songs ORDER BY upload_date DESC')
        songs = [dict(row) for row in cursor.fetchall()]
        conn.close()
        return songs
    
    def get_song(self, song_id):
        conn = self.get_connection()
        cursor = conn.cursor()
        cursor.execute('SELECT * FROM songs WHERE id = ?', (song_id,))
        song = cursor.fetchone()
        conn.close()
        return dict(song) if song else None
    
    def delete_song(self, song_id):
        conn = self.get_connection()
        cursor = conn.cursor()
        
        # Delete from playlist_songs first (foreign key constraint)
        cursor.execute('DELETE FROM playlist_songs WHERE song_id = ?', (song_id,))
        
        # Delete from play_history
        cursor.execute('DELETE FROM play_history WHERE song_id = ?', (song_id,))
        
        # Delete the song
        cursor.execute('DELETE FROM songs WHERE id = ?', (song_id,))
        
        conn.commit()
        conn.close()
    
    def record_play(self, song_id, user_id):
        conn = self.get_connection()
        cursor = conn.cursor()
        cursor.execute(
            'INSERT INTO play_history (song_id, user_id) VALUES (?, ?)',
            (song_id, user_id)
        )
        conn.commit()
        conn.close()
    
    def get_user_history(self, user_id, limit=20):
        conn = self.get_connection()
        cursor = conn.cursor()
        cursor.execute('''
            SELECT s.*, COUNT(ph.id) as play_count
            FROM songs s
            JOIN play_history ph ON s.id = ph.song_id
            WHERE ph.user_id = ?
            GROUP BY s.id
            ORDER BY play_count DESC, ph.played_at DESC
            LIMIT ?
        ''', (user_id, limit))
        history = [dict(row) for row in cursor.fetchall()]
        conn.close()
        return history
    
    def get_songs_by_mood(self, mood):
        mood_genre_map = {
            'happy': ['pop', 'dance', 'electronic'],
            'sad': ['acoustic', 'indie', 'classical'],
            'energetic': ['rock', 'metal', 'electronic'],
            'calm': ['ambient', 'classical', 'jazz'],
            'angry': ['metal', 'rock', 'punk'],
            'romantic': ['r&b', 'soul', 'pop']
        }
        
        genres = mood_genre_map.get(mood, [])
        if not genres:
            return self.get_all_songs()
        
        conn = self.get_connection()
        cursor = conn.cursor()
        placeholders = ','.join('?' * len(genres))
        cursor.execute(f'''
            SELECT * FROM songs 
            WHERE LOWER(genre) IN ({placeholders})
            ORDER BY RANDOM()
            LIMIT 20
        ''', genres)
        songs = [dict(row) for row in cursor.fetchall()]
        conn.close()
        return songs
    
    def create_playlist(self, name, mood_tag=''):
        conn = self.get_connection()
        cursor = conn.cursor()
        cursor.execute(
            'INSERT INTO playlists (name, mood_tag) VALUES (?, ?)',
            (name, mood_tag)
        )
        playlist_id = cursor.lastrowid
        conn.commit()
        conn.close()
        return playlist_id
    
    def get_all_playlists(self):
        conn = self.get_connection()
        cursor = conn.cursor()
        cursor.execute('SELECT * FROM playlists ORDER BY created_date DESC')
        playlists = [dict(row) for row in cursor.fetchall()]
        conn.close()
        return playlists
    
    def add_song_to_playlist(self, playlist_id, song_id):
        conn = self.get_connection()
        cursor = conn.cursor()
        cursor.execute(
            'INSERT OR IGNORE INTO playlist_songs (playlist_id, song_id) VALUES (?, ?)',
            (playlist_id, song_id)
        )
        conn.commit()
        conn.close()
    
    def get_playlist_songs(self, playlist_id):
        conn = self.get_connection()
        cursor = conn.cursor()
        cursor.execute('''
            SELECT s.* FROM songs s
            JOIN playlist_songs ps ON s.id = ps.song_id
            WHERE ps.playlist_id = ?
            ORDER BY ps.added_date DESC
        ''', (playlist_id,))
        songs = [dict(row) for row in cursor.fetchall()]
        conn.close()
        return songs
