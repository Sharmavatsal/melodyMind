# Single Page Application (SPA) Implementation

## Overview
MelodyMind now uses a Single Page Application architecture to enable continuous music playback while navigating between pages.

## How It Works

### 1. SPA Router (`static/js/spa.js`)
- Intercepts all navigation clicks on links with `data-spa-link` attribute
- Fetches page content via AJAX instead of full page reload
- Replaces only the main content area, preserving the audio player
- Updates browser URL using History API
- Handles browser back/forward buttons
- Executes page-specific scripts using `window.eval()` for global scope

### 2. Key Features
- **Continuous Playback**: Music keeps playing when switching pages
- **Loading Indicator**: Green progress bar at top during page loads
- **Smooth Transitions**: Fade in/out animations between pages
- **Active Link Highlighting**: Current page highlighted in sidebar
- **Script Execution**: Page-specific scripts run automatically using IIFE pattern
- **State Preservation**: Player state saved to localStorage

### 3. Navigation Links
All navigation links in `base.html` have the `data-spa-link` attribute:
```html
<a href="/" data-spa-link><i class="fas fa-home"></i> Home</a>
```

### 4. Script Compatibility
Page templates now use Immediately Invoked Function Expressions (IIFE) instead of `DOMContentLoaded`:

**Before (doesn't work with SPA):**
```javascript
document.addEventListener('DOMContentLoaded', () => {
    loadLibrary();
});
```

**After (works with SPA):**
```javascript
(function initLibraryPage() {
    loadLibrary();
})();
```

This ensures page-specific scripts execute immediately when loaded via AJAX.

### 5. Player State Persistence
- Current playlist saved to localStorage
- Queue persists across page navigation
- Playback position saved every 5 seconds
- State restored on page reload

## Updated Templates
The following templates have been updated to work with SPA:
- `index.html` - Uses `initHomePage()` IIFE
- `library.html` - Uses `initLibraryPage()` IIFE
- `mood_generator.html` - Uses `initMoodGeneratorPage()` IIFE
- `playlists.html` - Uses `initPlaylistsPage()` IIFE

## Testing the SPA

1. Start the server: `python app.py`
2. Upload some songs
3. Play a song
4. Navigate between pages (Home, Library, Playlists, etc.)
5. Verify music continues playing without interruption
6. Check that page content loads properly

## Console Messages
The SPA logs helpful messages to the browser console:
- `🔄 Loading page: /library` - Page load started
- `✅ Page loaded successfully: /library` - Page loaded
- `🎵 Navigate between pages without interrupting playback` - SPA enabled

## Troubleshooting

### Pages not loading content
- Check browser console for JavaScript errors
- Verify scripts are using IIFE pattern, not `DOMContentLoaded`
- Make sure `window.eval()` is not blocked by CSP

### Music stops when navigating
- Verify all navigation links have `data-spa-link` attribute
- Check that `spa.js` is loaded before other scripts
- Ensure audio element is in `base.html`, not page templates

## Fallback Behavior
If AJAX loading fails, the SPA automatically falls back to normal navigation to ensure the app remains functional.
