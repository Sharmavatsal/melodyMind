# MelodyMind - Complete Setup Guide

## Quick Start

```bash
# 1. Install dependencies
pip install -r requirements.txt

# 2. Initialize database
cd app
python database.py

# 3. Run the application
python app.py

# 4. Open browser
# Navigate to http://localhost:5000
```

## Project Structure Created

```
melodymind/
├── app/
│   ├── static/
│   │   ├── css/
│   │   │   └── style.css (Dark theme, Spotify-inspired)
│   │   ├── js/
│   │   │   ├── main.js (Core functionality)
│   │   │   ├── guitar-tuner.js (Real-time tuner)
│   │   │   └── virtual-piano.js (Piano keyboard)
│   │   └── uploads/ (Song storage)
│   ├── templates/
│   │   ├── base.html (Base template with sidebar)
│   │   ├── index.html (Home with recommendations)
│   │   ├── library.html (Song library)
│   │   ├── playlists.html (Playlist management)
│   │   ├── playlist_detail.html (Single playlist view)
│   │   ├── mood_generator.html (Mood-based playlists)
│   │   ├── guitar_tuner.html (Guitar tuner tool)
│   │   └── virtual_piano.html (Virtual piano)
│   ├── models/
│   │   └── genre_detector.py (ML genre classification)
│   ├── app.py (Flask backend)
│   └── database.py (SQLite schema)
├── requirements.txt
└── README.md
```

## Features Implemented

### 1. Music Management System ✅
- Upload MP3/WAV files
- Store metadata (title, artist, genre)
- HTML5 audio player
- Download functionality

### 2. AI Recommendation System ✅
- Listening history tracking
- Content-based filtering
- Genre/artist similarity
- "Recommended For You" section

### 3. Mood-Based Playlist Generator ✅
- 6 moods: Happy, Sad, Energetic, Calm, Angry, Romantic
- Automatic genre mapping
- Instant playlist creation

### 4. Automatic Genre Detection ✅
- Librosa feature extraction (MFCCs, chroma, spectral)
- Random Forest classifier
- Fallback rule-based detection

### 5. Playlist System ✅
- Create custom playlists
- Add/remove songs
- Auto-generated mood playlists
- Playlist statistics

### 6. Real-Time Guitar Tuner ✅
- Microphone access
- Autocorrelation frequency detection
- 6 guitar strings (E2, A2, D3, G3, B3, E4)
- Visual tuning indicator

### 7. Virtual Piano ✅
- 2-octave keyboard
- Mouse click playback
- Keyboard shortcuts (A-K keys)
- Web Audio API oscillators

### 8. Database Schema ✅
- songs table
- playlists table
- playlist_songs junction
- play_history tracking

## API Endpoints

### Songs
- `POST /api/upload` - Upload new song
- `GET /api/songs` - Get all songs
- `POST /api/play/<id>` - Record play
- `GET /api/download/<id>` - Download song

### Playlists
- `POST /api/create-playlist` - Create playlist
- `POST /api/mood-playlist` - Generate mood playlist
- `GET /api/recommendations` - Get recommendations

## UI/UX Features

- Dark theme (Spotify-inspired)
- Responsive sidebar navigation
- Font Awesome icons
- Smooth transitions
- Hover effects
- Audio player controls
- Progress bars
- Modal dialogs

## Next Steps

1. Run `python app/database.py` to create the database
2. Run `python app/app.py` to start the server
3. Upload some songs to build your library
4. Play songs to generate listening history
5. Get personalized recommendations
6. Try the Guitar Tuner and Virtual Piano

## Troubleshooting

**Issue:** Module not found  
**Solution:** Run `pip install -r requirements.txt`

**Issue:** Database error  
**Solution:** Delete `melodymind.db` and run `python database.py` again

**Issue:** Upload fails  
**Solution:** Check file format (MP3/WAV only) and size (<50MB)

**Issue:** Genre detection slow  
**Solution:** Normal - audio processing takes 5-10 seconds per song

**Issue:** Microphone not working (Guitar Tuner)  
**Solution:** Allow microphone permissions in browser

## Technologies Used

- **Flask** - Web framework
- **SQLite** - Database
- **librosa** - Audio analysis
- **scikit-learn** - Machine learning
- **Web Audio API** - Real-time audio
- **HTML5 Audio** - Music playback
- **Vanilla JavaScript** - No frameworks
- **CSS3** - Modern styling

Enjoy MelodyMind! 🎵
