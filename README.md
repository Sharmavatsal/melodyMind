# MelodyMind — AI-Driven Music Recommendation & Interactive Music Platform

A full-stack web application featuring AI-powered music recommendations, mood-based playlists, automatic genre detection, and interactive music tools.

## Features

### 🎵 Music Management System
- Upload audio files (MP3/WAV) with metadata
- Song library with HTML5 audio player
- Download songs directly from the platform

### 🤖 AI Recommendation System
- Content-based filtering using TF-IDF and cosine similarity
- Personalized recommendations based on listening history
- Tracks user play history automatically

### 🎭 Mood-Based Playlist Generator
- Select from 6 moods: Happy, Sad, Energetic, Calm, Angry, Romantic
- Auto-generates playlists matching your mood
- Maps moods to song attributes and genres

### 🎼 Automatic Genre Detection
- ML-powered genre detection using librosa
- Extracts audio features: MFCCs, chroma, spectral contrast
- Random Forest classifier for accurate predictions

### 📂 Playlist System
- Create and manage custom playlists
- Save mood-generated playlists
- Sequential playback support

### 🎸 Real-Time Guitar Tuner
- Microphone-based pitch detection
- Autocorrelation algorithm for frequency analysis
- Visual tuning meter with flat/sharp indicators
- Standard guitar tuning reference (E2-E4)

### 🎹 Virtual Piano
- 2-octave on-screen keyboard
- Click or keyboard shortcuts to play
- Web Audio API for sound generation
- Visual key highlighting

## Tech Stack

- **Backend**: Python, Flask
- **Database**: SQLite
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **ML/AI**: scikit-learn, librosa, numpy
- **Audio**: Web Audio API

## Installation

1. Clone the repository
2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the application:
```bash
python app.py
```

4. Open your browser and navigate to `http://localhost:5000`

## Project Structure

```
/app
  /static
    /css
      style.css
    /js
      main.js
      piano.js
      tuner.js
    /uploads       # Audio files stored here
  /templates       # HTML templates
  /models          # ML scripts
    genre_detector.py
    recommender.py
  app.py           # Flask application
  database.py      # Database operations
  requirements.txt
  README.md
```

## Usage

1. **Upload Songs**: Go to Home page and use the upload form
2. **Browse Library**: View all uploaded songs in the Library
3. **Get Recommendations**: Check the "Recommended For You" section on Home
4. **Generate Mood Playlists**: Select your mood in the Mood Generator
5. **Tune Guitar**: Use the Guitar Tuner with your microphone
6. **Play Piano**: Use the Virtual Piano with mouse or keyboard

## Keyboard Shortcuts (Virtual Piano)

- White keys: A, S, D, F, G, H, J, K
- Black keys: W, E, T, Y, U

## Notes

- The genre detection model requires training data. Initially, it will return "Unknown" until trained with sufficient samples.
- Microphone access is required for the Guitar Tuner feature.
- Supported audio formats: MP3, WAV (max 50MB per file)

## Future Enhancements

- User authentication and profiles
- Social features (share playlists, follow users)
- Advanced ML models for better recommendations
- Lyrics display and synchronization
- Mobile app version

## License

MIT License
