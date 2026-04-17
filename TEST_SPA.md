# Testing the SPA (Continuous Playback)

## Quick Test Steps

1. **Start the server**:
   ```bash
   cd melodymind
   python app.py
   ```
   Or use the run script:
   - Windows: `run.bat`
   - Linux/Mac: `./run.sh`

2. **Open in browser**: http://localhost:5000

3. **Upload a song** (if you haven't already):
   - Go to Home page
   - Fill in the upload form
   - Select an MP3/WAV file
   - Click "Upload Song"

4. **Test continuous playback**:
   - Click on a song to play it
   - While the song is playing, click on different menu items:
     - Library
     - Playlists
     - Mood Generator
     - Guitar Tuner
     - Virtual Piano
   - **Expected**: Music should continue playing without interruption!

5. **Check the browser console** (F12):
   - You should see messages like:
     - `✅ SPA Navigation enabled - Music will play continuously!`
     - `🔄 Loading page: /library`
     - `✅ Page loaded successfully: /library`

6. **Test other features**:
   - Add songs to queue (click the queue icon on song cards)
   - Use keyboard shortcuts (Space to play/pause, arrows to seek)
   - Test browser back/forward buttons
   - Refresh the page - player state should be restored

## What to Look For

✅ **Working correctly**:
- Music plays without stopping when navigating
- Green loading bar appears briefly at top
- Page content changes smoothly with fade effect
- Active menu item is highlighted
- Queue badge shows correct count
- Browser URL updates

❌ **Issues**:
- Music stops when clicking menu items
- Full page reload (white flash)
- Console errors
- Navigation doesn't work

## Troubleshooting

If music stops when navigating:
1. Check browser console for errors
2. Verify all navigation links have `data-spa-link` attribute
3. Make sure `spa.js` is loaded in `base.html`
4. Clear browser cache and reload

If pages don't load:
1. Check Flask server is running
2. Verify routes exist in `app.py`
3. Check browser console for 404 errors
