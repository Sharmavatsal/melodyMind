# MelodyMind — AI-Driven Music Recommendation & Interactive Music Platform

A full-stack web application for music management, AI-powered recommendations, mood-based playlists, and interactive music tools.

## Features

🎵 **Music Management System**
- Upload audio files (MP3/WAV) with metadata
- Song library with HTML5 audio player
- Download songs

🤖 **AI Recommendation System**
- Track listening history
- Content-based filtering
- Personalized recommendations

🎭 **Mood-Based Playlist Generator**
- Select mood (Happy, Sad, Energetic, Calm, Angry, Romantic)
- Auto-generate playlists matching mood

🎼 **Automatic Genre Detection**
- ML-powered genre classification
- Uses librosa for audio feature extraction
- Random Forest classifier

📂 **Playlist System**
- Create and manage playlists
- Auto-generated mood playlists

🎸 **Real-Time Guitar Tuner**
- Microphone access via Web Audio API
- Real-time frequency detection
- Visual tuning indicator

🎹 **Virtual Piano**
- 2-octave on-screen keyboard
- Playable by mouse or keyboard
- Web Audio API sound generation

## Installation

```bash
# Install dependencies
pip install -r requirements.txt

# Initialize database
python app/database.py

# Run the application
python app/app.py
```

## Usage

1. Navigate to `http://localhost:5000`
2. Upload songs via the Library page
3. Play songs and build listening history
4. Get personalized recommendations on the Home page
5. Generate mood-based playlists
6. Use Guitar Tuner and Virtual Piano tools

## Tech Stack

- **Backend:** Python (Flask)
- **Database:** SQLite
- **Frontend:** Vanilla JavaScript, HTML5, CSS3
- **ML/AI:** scikit-learn, librosa
- **Audio:** Web Audio API, HTML5 Audio

## Project Structure

```
melodymind/
├── app/
│   ├── static/
│   │   ├── css/
│   │   ├── js/
│   │   └── uploads/
│   ├── templates/
│   ├── models/
│   ├── app.py
│   └── database.py
├── requirements.txt
└── README.md
```

## License

MIT License
