# Playback Debugging Guide

## What I've Fixed:

1. ✅ **File Upload** - Files now save to correct location
2. ✅ **File Access** - Files are accessible via HTTP (tested with 200 OK)
3. ✅ **JavaScript** - Added debugging and fixed playlist management

## Test the Playback:

### Option 1: Test Page (Simplest)
1. Go to: http://127.0.0.1:5000/test-player
2. Click "Play Song" button
3. If this works, the issue is in the main player code
4. If this doesn't work, it's a browser/codec issue

### Option 2: Main Page with Console
1. Go to: http://127.0.0.1:5000
2. Press F12 to open Developer Tools
3. Go to Console tab
4. Refresh the page
5. Click on a song card
6. Check console for messages like:
   - "displaySongs called with X songs"
   - "Playlist set with X songs"
   - "playFromList called with index: X"
   - "Playing song: [song object]"
   - "Playing song: Title, Path: /static/uploads/..."

### What to Look For:

**If you see errors like:**
- "setPlaylist function not found" → JavaScript loading issue
- "Song not found at index" → Playlist not set correctly
- "Error playing audio: NotSupportedError" → Browser doesn't support MP3
- "Error playing audio: NotAllowedError" → Browser blocked autoplay
- "404 Not Found" → File path is wrong

**If you see in Network tab (F12 → Network):**
- Request to `/static/uploads/filename.mp3` with status 200 → File loads OK
- Request to `/static/uploads/filename.mp3` with status 404 → File not found
- No request at all → JavaScript not trying to play

## Common Issues & Solutions:

### Issue 1: Browser Doesn't Support MP3
**Solution:** Try uploading a WAV file instead

### Issue 2: Autoplay Blocked
**Solution:** User must interact with page first (click something)

### Issue 3: MIME Type Wrong
**Check:** Flask should serve MP3 as `audio/mpeg`
**Fix:** Already handled by Flask's static file serving

### Issue 4: File Path Wrong
**Check:** Database has `static/uploads/filename.mp3`
**Check:** Browser requests `/static/uploads/filename.mp3`
**Fix:** Already fixed in player.js (adds leading slash)

## Current File Status:

Run this to check:
```bash
cd melodymind
python check_data.py
```

Should show:
- ✓ Songs in database with correct paths
- ✓ Audio files exist on disk
- ✓ File paths match

## Manual Test:

Open browser and go directly to:
http://127.0.0.1:5000/static/uploads/20260415_222714_demon_slayer_infinity_.mp3

- If it downloads/plays → File serving works
- If 404 error → File path issue
- If 403 error → Permission issue

## Next Steps:

1. Try the test page first
2. Check browser console for errors
3. Check Network tab for file requests
4. Report back what you see!
