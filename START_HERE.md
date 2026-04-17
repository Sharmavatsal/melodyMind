# 🚀 START HERE - Quick Start Guide

## Running MelodyMind in 3 Easy Steps

### Step 1: Open Terminal/Command Prompt

**Windows:**
- Press `Win + R`
- Type `cmd` and press Enter

**Mac:**
- Press `Cmd + Space`
- Type `terminal` and press Enter

**Linux:**
- Press `Ctrl + Alt + T`

### Step 2: Navigate to Project Folder

```bash
cd E:\Project\MelodyMind\melodymind
```

(Replace with your actual path if different)

### Step 3: Run the Project

**Windows:**
```bash
run.bat
```

**Mac/Linux:**
```bash
chmod +x run.sh
./run.sh
```

**Or manually:**
```bash
python app.py
```

### Step 4: Open in Browser

Once you see "Running on http://127.0.0.1:5000", open your browser and go to:

```
http://localhost:5000
```

## 🎉 That's It!

You should now see the MelodyMind home page.

## First Time Using?

1. **Upload a song:**
   - Click on "Home" in the sidebar
   - Fill in song title and artist
   - Choose an MP3/WAV file
   - Click "Upload Song"

2. **Play music:**
   - Click on any song card to play
   - Use the player at the bottom

3. **Try features:**
   - 📚 Library - View all songs
   - 📋 Playlists - Create playlists
   - 🎭 Mood Generator - Get mood-based playlists
   - 🎸 Guitar Tuner - Tune your guitar
   - 🎹 Virtual Piano - Play piano

## ⌨️ Keyboard Shortcuts

While playing music:
- `Space` - Play/Pause
- `→` - Seek forward 5s
- `←` - Seek backward 5s
- `Shift + →` - Next track
- `Shift + ←` - Previous track
- `↑` - Volume up
- `↓` - Volume down
- `M` - Mute
- `S` - Shuffle
- `R` - Repeat

## 🎹 Virtual Piano Keys

- **Lower Octave:** Z X C V B N M
- **Middle Octave:** A S D F G H J
- **Upper Octave:** Q W E R T Y U
- **Black Keys:** 2 3 5 6 7 9 0

## ❌ Stopping the Server

Press `Ctrl + C` in the terminal

## 🐛 Problems?

### "Module not found" error?
```bash
pip install flask werkzeug librosa scikit-learn numpy
```

### Port 5000 already in use?
Kill the process or use a different port:
```bash
python app.py --port 5001
```

### Need more help?
Check `HOW_TO_RUN.md` for detailed instructions

## 📁 Project Location

Your project is at:
```
E:\Project\MelodyMind\melodymind\
```

## 🎵 Enjoy MelodyMind!

Have fun exploring all the features!
