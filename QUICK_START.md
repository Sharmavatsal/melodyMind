# MelodyMind - Quick Start Guide

## Start the Application

### Windows
```bash
cd melodymind
run.bat
```

### Linux/Mac
```bash
cd melodymind
./run.sh
```

### Manual Start
```bash
cd melodymind
python app.py
```

Then open: **http://localhost:5000**

## First Time Setup

1. **Upload a song:**
   - Go to Home page
   - Fill in Title and Artist
   - Select an MP3/WAV file
   - Click "Upload Song"
   - Genre will be auto-detected

2. **Play music:**
   - Click on any song card to play
   - Use the player controls at the bottom

3. **Test SPA navigation:**
   - While music is playing, click different menu items
   - Music should continue without interruption

## Features to Try

### 🎵 Music Player
- Play/Pause: Click button or press Space
- Next/Previous: Click buttons or Shift + Arrow keys
- Seek: Click progress bar or use Arrow keys
- Volume: Click volume bar or use Up/Down arrows
- Shuffle: Click shuffle button or press S
- Repeat: Click repeat button or press R

### 📚 Library
- View all uploaded songs
- Play, queue, download, or delete songs

### 📋 Playlists
- Create custom playlists
- Add songs to playlists
- Play entire playlists

### 🎭 Mood Generator
- Select a mood (Happy, Sad, Energetic, etc.)
- Get auto-generated playlist based on mood

### 🎸 Guitar Tuner
- Real-time pitch detection
- Tune your guitar using microphone

### 🎹 Virtual Piano
- Full 88-key piano
- Play with mouse or keyboard shortcuts

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Space | Play/Pause |
| → | Seek forward 5s |
| ← | Seek backward 5s |
| Shift + → | Next track |
| Shift + ← | Previous track |
| ↑ | Volume up |
| ↓ | Volume down |
| M | Mute/Unmute |
| S | Toggle shuffle |
| R | Toggle repeat |

## Troubleshooting

### Music not playing
- Check if file uploaded successfully
- Look for errors in browser console (F12)
- Verify file is in `static/uploads/` folder

### Pages not loading content
- Clear browser cache and hard refresh (Ctrl+Shift+R)
- Check browser console for errors
- Restart the Flask server

### Piano not visible
- Navigate away and back to Virtual Piano page
- Check browser console for errors
- Make sure you're using a modern browser

### Guitar tuner not working
- Click "Start Tuner" button
- Allow microphone access when prompted
- Check browser console for errors
- Make sure you're using HTTPS or localhost (required for microphone)

### Upload fails
- Check file size (max 50MB)
- Ensure file is MP3 or WAV format
- Check server console for errors

## File Locations

- **Uploaded songs:** `melodymind/static/uploads/`
- **Database:** `melodymind/melodymind.db`
- **Logs:** Check terminal/console output

## Need Help?

Check these files for more information:
- `SPA_IMPLEMENTATION.md` - How the SPA works
- `SPA_FIX_APPLIED.md` - Recent fixes
- `TEST_SPA.md` - Detailed testing instructions
- `README.md` - Full project documentation
