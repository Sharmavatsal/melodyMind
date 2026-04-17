# MelodyMind - Data Storage Explained

## 📁 File Structure

```
E:\Project\LaunchED_Global - MANUAL\melodymind\
│
├── melodymind.db                    ← SQLite DATABASE (song metadata)
│
├── static/
│   └── uploads/                     ← AUDIO FILES (MP3/WAV)
│       ├── 20260415_220557_song1.mp3
│       ├── 20260415_220558_song2.mp3
│       └── ...
│
├── app.py                           ← Flask application
├── database.py                      ← Database operations
└── ...
```

## 🗄️ Database: `melodymind.db`

**Location:** `E:\Project\LaunchED_Global - MANUAL\melodymind\melodymind.db`

**Type:** SQLite database file

**What's Stored:**
- Song metadata (title, artist, genre, upload date)
- File paths (references to audio files)
- Playlists
- Play history
- User sessions

**Tables:**
1. `songs` - Song information
2. `playlists` - Playlist names and metadata
3. `playlist_songs` - Which songs are in which playlists
4. `play_history` - Track what users have played

### Songs Table Structure:
```sql
CREATE TABLE songs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    artist TEXT NOT NULL,
    genre TEXT,
    mood_tag TEXT,
    file_path TEXT NOT NULL,              ← Path to actual audio file
    upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

## 🎵 Audio Files: `static/uploads/`

**Location:** `E:\Project\LaunchED_Global - MANUAL\melodymind\static\uploads\`

**What's Stored:**
- Actual MP3 and WAV audio files
- Files are renamed with timestamp prefix: `20260415_220557_originalname.mp3`

**How It Works:**
1. User uploads a file through the web form
2. Flask saves the file to `static/uploads/`
3. Database stores the path: `static/uploads/20260415_220557_song.mp3`
4. When playing, browser requests: `http://127.0.0.1:5000/static/uploads/20260415_220557_song.mp3`
5. Flask serves the file from disk

## 🔄 Data Flow

### Upload Process:
```
User Browser
    ↓ (uploads file)
Flask app.py
    ↓ (saves file)
static/uploads/20260415_220557_song.mp3  ← Physical file
    ↓ (stores path)
melodymind.db → songs table              ← Metadata
```

### Playback Process:
```
User clicks play
    ↓
JavaScript player.js
    ↓ (requests file)
GET /static/uploads/20260415_220557_song.mp3
    ↓
Flask serves file
    ↓
Browser plays audio
```

## 🔍 Check Your Data

### View Database Contents:
```bash
cd melodymind
python -c "from database import Database; db = Database(); songs = db.get_all_songs(); print(songs)"
```

### View Uploaded Files:
```bash
cd melodymind
dir static\uploads
```

### Check Database Size:
```bash
cd melodymind
dir melodymind.db
```

## 📊 Current Status

**Database:** `E:\Project\LaunchED_Global - MANUAL\melodymind\melodymind.db`
- Size: 28,672 bytes (28 KB)
- Last Modified: 15-04-2026 22:12:42
- Contains: 1 test song

**Uploads Folder:** `E:\Project\LaunchED_Global - MANUAL\melodymind\static\uploads\`
- Currently: Empty (no actual audio files yet)

## ⚠️ Current Issue

The database shows songs are being added (logs confirm this), but:
1. Files are not appearing in `static/uploads/` folder
2. Database queries return empty results

**Possible Causes:**
1. File save is failing silently
2. Database transaction not committing
3. Working directory mismatch
4. Permission issues

**Solution:** The enhanced logging I added will show exactly where the failure occurs.

## 🛠️ Manual Database Inspection

You can inspect the database directly using SQLite:

```bash
cd melodymind
sqlite3 melodymind.db

# Then run these commands:
.tables                          # Show all tables
SELECT * FROM songs;             # Show all songs
SELECT * FROM playlists;         # Show all playlists
.exit                            # Exit SQLite
```

Or use a GUI tool like:
- DB Browser for SQLite (https://sqlitebrowser.org/)
- Open `melodymind.db` to see all data visually

## 📝 Summary

**Metadata (song info)** → `melodymind.db` (SQLite database)
**Audio files** → `static/uploads/` (folder on disk)
**Connection** → Database stores file paths that point to audio files

The database is just a catalog - it tells the app where to find the actual audio files!
