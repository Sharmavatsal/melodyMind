#!/usr/bin/env python
"""Quick test to verify upload functionality"""

from database import Database
import os

# Check database
db = Database()
songs = db.get_all_songs()

print("=" * 50)
print("DATABASE STATUS")
print("=" * 50)
print(f"Total songs in database: {len(songs)}")

if songs:
    print("\nSongs:")
    for song in songs:
        print(f"  - {song['title']} by {song['artist']}")
        print(f"    Genre: {song['genre']}")
        print(f"    Path: {song['file_path']}")
        print(f"    File exists: {os.path.exists(song['file_path'])}")
        print()
else:
    print("\nNo songs in database yet.")
    print("\nTo upload a song:")
    print("1. Go to http://127.0.0.1:5000")
    print("2. Fill in the upload form")
    print("3. Select an MP3 or WAV file")
    print("4. Click 'Upload Song'")

print("\n" + "=" * 50)
print("UPLOAD FOLDER STATUS")
print("=" * 50)
upload_folder = 'static/uploads'
if os.path.exists(upload_folder):
    files = [f for f in os.listdir(upload_folder) if f.endswith(('.mp3', '.wav'))]
    print(f"Files in {upload_folder}: {len(files)}")
    for f in files:
        print(f"  - {f}")
else:
    print(f"Upload folder does not exist: {upload_folder}")

print("\n" + "=" * 50)
