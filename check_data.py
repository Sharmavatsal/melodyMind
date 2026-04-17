#!/usr/bin/env python
"""Quick script to check all data storage locations"""

import os
import sqlite3
from datetime import datetime

print("=" * 80)
print("MELODYMIND DATA STORAGE CHECK")
print("=" * 80)

# Check working directory
print(f"\n📂 Working Directory:")
print(f"   {os.getcwd()}")

# Check database
db_path = 'melodymind.db'
print(f"\n🗄️  Database: {db_path}")
print(f"   Full path: {os.path.abspath(db_path)}")
print(f"   Exists: {os.path.exists(db_path)}")
if os.path.exists(db_path):
    size = os.path.getsize(db_path)
    print(f"   Size: {size:,} bytes ({size/1024:.2f} KB)")
    modified = datetime.fromtimestamp(os.path.getmtime(db_path))
    print(f"   Last modified: {modified}")

# Check uploads folder
uploads_path = 'static/uploads'
print(f"\n🎵 Uploads Folder: {uploads_path}")
print(f"   Full path: {os.path.abspath(uploads_path)}")
print(f"   Exists: {os.path.exists(uploads_path)}")
if os.path.exists(uploads_path):
    files = [f for f in os.listdir(uploads_path) if f.endswith(('.mp3', '.wav'))]
    print(f"   Audio files: {len(files)}")
    for f in files:
        fpath = os.path.join(uploads_path, f)
        size = os.path.getsize(fpath)
        print(f"      - {f} ({size:,} bytes)")

# Check database contents
print(f"\n📊 Database Contents:")
try:
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    # Songs
    cursor.execute('SELECT COUNT(*) FROM songs')
    song_count = cursor.fetchone()[0]
    print(f"   Songs: {song_count}")
    
    if song_count > 0:
        cursor.execute('SELECT id, title, artist, genre, file_path FROM songs')
        print(f"\n   Song Details:")
        for row in cursor.fetchall():
            song_id, title, artist, genre, file_path = row
            file_exists = os.path.exists(file_path)
            status = "✓" if file_exists else "✗"
            print(f"      {status} ID {song_id}: {title} by {artist} ({genre})")
            print(f"        Path: {file_path}")
            print(f"        File exists: {file_exists}")
    
    # Playlists
    cursor.execute('SELECT COUNT(*) FROM playlists')
    playlist_count = cursor.fetchone()[0]
    print(f"\n   Playlists: {playlist_count}")
    
    if playlist_count > 0:
        cursor.execute('SELECT id, name FROM playlists')
        for row in cursor.fetchall():
            playlist_id, name = row
            cursor.execute('SELECT COUNT(*) FROM playlist_songs WHERE playlist_id = ?', (playlist_id,))
            song_count = cursor.fetchone()[0]
            print(f"      - {name} ({song_count} songs)")
    
    # Play history
    cursor.execute('SELECT COUNT(*) FROM play_history')
    play_count = cursor.fetchone()[0]
    print(f"\n   Play history entries: {play_count}")
    
    conn.close()
except Exception as e:
    print(f"   Error reading database: {e}")

print("\n" + "=" * 80)
print("SUMMARY")
print("=" * 80)
print(f"✓ Database location: {os.path.abspath(db_path)}")
print(f"✓ Uploads location: {os.path.abspath(uploads_path)}")
print(f"✓ Songs in database: {song_count}")
print(f"✓ Audio files on disk: {len(files) if os.path.exists(uploads_path) else 0}")
print("=" * 80)
