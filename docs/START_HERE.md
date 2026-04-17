# 🎵 MelodyMind - Quick Start Guide

## ✅ Complete Project Created!

All files have been successfully created. Here's what you have:

### 📁 Project Structure
```
melodymind/
├── app/
│   ├── static/
│   │   ├── css/
│   │   │   └── style.css ✅ (Dark theme, Spotify-inspired)
│   │   ├── js/
│   │   │   ├── main.js ✅ (Core functionality)
│   │   │   ├── guitar-tuner.js ✅ (Real-time tuner)
│   │   │   └── virtual-piano.js ✅ (Piano keyboard)
│   │   └── uploads/ ✅ (Song storage)
│   ├── templates/
│   │   ├── base.html ✅ (Base template with sidebar)
│   │   ├── index.html ✅ (Home with recommendations)
│   │   ├── library.html ✅ (Song library)
│   │   ├── playlists.html ✅ (Playlist management)
│   │   ├── playlist_detail.html ✅ (Single playlist view)
│   │   ├── mood_generator.html ✅ (Mood-based playlists)
│   │   ├── guitar_tuner.html ✅ (Guitar tuner tool)
│   │   └── virtual_piano.html ✅ (Virtual piano)
│   ├── models/
│   │   └── genre_detector.py ✅ (ML genre classification)
│   ├── app.py ✅ (Flask backend)
│   └── database.py ✅ (SQLite schema)
├── requirements.txt ✅
├── README.md ✅
├── SETUP_GUIDE.md ✅
└── START_HERE.md ✅ (You are here!)
```

## 🚀 Installation & Setup (3 Steps)

### Step 1: Install Dependencies
```bash
cd melodymind
pip install -r requirements.txt
```

**Note:** This will install:
- Flask (web framework)
- librosa (audio analysis)
- scikit-learn (machine learning)
- numpy, pandas (data processing)
- joblib (model persistence)
- soundfile (audio file handling)

### Step 2: Initialize Database
```bash
cd app
python database.py
```

This creates `melodymind.db` with all necessary tables.

### Step 3: Run the Application
```bash
python app.py
```

The server will start on `http://localhost:5000`

## 🎯 First Steps After Launch

1. **Open your browser** → Navigate to `http://localhost:5000`

2. **Upload some songs:**
   - Go to Library page
   - Click "Upload New Song"
   - Select MP3/WAV file
   - Fill in title and artist
   - Leave genre blank for auto-detection
   - Click "Upload Song"

3. **Play songs:**
   - Click play button on any song
   - This builds your listening history

4. **Get recommendations:**
   - Go back to Home page
   - See "Recommended For You" section
   - Based on your listening history

5. **Generate mood playlists:**
   - Go to Mood Generator
   - Click a mood (Happy, Sad, Energetic, etc.)
   - Instant playlist creation!

6. **Try the tools:**
   - **Guitar Tuner:** Click "Start Tuner", allow microphone, play guitar
   - **Virtual Piano:** Click keys or use keyboard (A-K keys)

## 🎵 Features Overview

### 1. Music Management System
- Upload MP3/WAV files
- Automatic genre detection using ML
- HTML5 audio player
- Download songs

### 2. AI Recommendation System
- Tracks what you listen to
- Recommends similar songs
- Based on genre and artist similarity

### 3. Mood-Based Playlist Generator
- 6 moods: Happy, Sad, Energetic, Calm, Angry, Romantic
- Automatic genre mapping
- Creates playlists instantly

### 4. Automatic Genre Detection
- Uses librosa for audio feature extraction
- MFCCs, chroma, spectral features
- Random Forest classifier
- Fallback rule-based detection

### 5. Playlist System
- Create custom playlists
- Auto-generated mood playlists
- Add/remove songs
- View playlist details

### 6. Real-Time Guitar Tuner
- Microphone access via Web Audio API
- Autocorrelation frequency detection
- 6 guitar strings (E2, A2, D3, G3, B3, E4)
- Visual tuning indicator (flat/sharp/in-tune)

### 7. Virtual Piano
- 2-octave keyboard (C4-C5)
- Mouse click or keyboard shortcuts
- Web Audio API oscillators
- Visual key highlighting
- Demo melody playback

## 🎨 UI/UX Features

- **Dark Theme:** Spotify-inspired design
- **Responsive:** Works on desktop and mobile
- **Sidebar Navigation:** Easy access to all features
- **Font Awesome Icons:** Professional look
- **Smooth Transitions:** Polished interactions
- **Audio Controls:** Built-in HTML5 player

## 📊 Database Schema

### songs
- id, title, artist, genre, mood_tag, file_path, upload_date

### playlists
- id, name, created_date, mood_tag

### playlist_songs
- id, playlist_id, song_id

### play_history
- id, song_id, played_at

## 🔧 API Endpoints

### Songs
- `POST /api/upload` - Upload new song
- `GET /api/songs` - Get all songs
- `POST /api/play/<id>` - Record play
- `GET /api/download/<id>` - Download song

### Playlists
- `POST /api/create-playlist` - Create playlist
- `POST /api/mood-playlist` - Generate mood playlist
- `GET /api/recommendations` - Get recommendations

## 🐛 Troubleshooting

### Issue: Module not found
**Solution:** Run `pip install -r requirements.txt`

### Issue: Database error
**Solution:** Delete `melodymind.db` and run `python database.py` again

### Issue: Upload fails
**Solution:** 
- Check file format (MP3/WAV only)
- Check file size (<50MB)
- Ensure uploads folder exists

### Issue: Genre detection slow
**Solution:** Normal - audio processing takes 5-10 seconds per song

### Issue: Microphone not working (Guitar Tuner)
**Solution:** 
- Allow microphone permissions in browser
- Check browser console for errors
- Try HTTPS (some browsers require it)

### Issue: No sound from Virtual Piano
**Solution:**
- Check browser audio permissions
- Ensure speakers/headphones are connected
- Try clicking a key first (some browsers require user interaction)

## 🎓 How It Works

### Genre Detection
1. Load audio file with librosa
2. Extract features:
   - MFCCs (Mel-frequency cepstral coefficients)
   - Chroma features
   - Spectral contrast
   - Zero crossing rate
   - Spectral centroid
   - Tempo
3. Feed to Random Forest classifier
4. Return predicted genre

### Recommendation System
1. Track user's listening history
2. Find most played genres
3. Recommend songs from those genres
4. Exclude recently played songs
5. Use cosine similarity for content-based filtering

### Guitar Tuner
1. Access microphone via Web Audio API
2. Capture audio samples
3. Apply autocorrelation algorithm
4. Detect dominant frequency
5. Match to nearest guitar string
6. Calculate cents (deviation)
7. Display visual feedback

### Virtual Piano
1. Create Web Audio API context
2. Generate oscillators for each note
3. Apply ADSR envelope (Attack, Decay, Sustain, Release)
4. Map keyboard keys to piano notes
5. Handle mouse and keyboard events
6. Visual feedback on key press

## 📝 Next Steps

1. **Add more songs** to build a diverse library
2. **Play songs** to generate listening history
3. **Create custom playlists** for different occasions
4. **Try mood generator** for different moods
5. **Tune your guitar** with the real-time tuner
6. **Play piano** and create melodies

## 🎉 You're All Set!

MelodyMind is ready to use. Enjoy your AI-powered music platform!

For detailed documentation, see:
- `README.md` - Project overview
- `SETUP_GUIDE.md` - Detailed setup instructions

## 💡 Tips

- Upload at least 10 songs for better recommendations
- Play songs completely for accurate history tracking
- Try different moods to discover new music
- Use Guitar Tuner in a quiet environment
- Virtual Piano works best with headphones

Happy music making! 🎵🎸🎹
