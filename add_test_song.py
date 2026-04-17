#!/usr/bin/env python
"""Add a test song to the database for testing playback"""

from database import Database
import os

db = Database()

# Create a dummy entry (you'll need to have an actual MP3 file)
print("Adding test song to database...")

# Check if we have any MP3 files in uploads
upload_folder = 'static/uploads'
mp3_files = [f for f in os.listdir(upload_folder) if f.endswith(('.mp3', '.wav'))] if os.path.exists(upload_folder) else []

if mp3_files:
    # Use existing file
    filepath = os.path.join(upload_folder, mp3_files[0]).replace('\\', '/')
    print(f"Found existing file: {filepath}")
else:
    # Create a placeholder path (won't play but will test the UI)
    filepath = 'static/uploads/test_song.mp3'
    print(f"No files found, using placeholder: {filepath}")

song_id = db.add_song(
    title='Test Song',
    artist='Test Artist',
    genre='Pop',
    file_path=filepath
)

print(f"✓ Test song added with ID: {song_id}")

# Verify
songs = db.get_all_songs()
print(f"\nTotal songs in database: {len(songs)}")
for song in songs:
    print(f"  - {song['title']} by {song['artist']} ({song['genre']})")
    print(f"    Path: {song['file_path']}")
    print(f"    File exists: {os.path.exists(song['file_path'])}")

print("\nNow refresh your browser and try clicking the play button!")
