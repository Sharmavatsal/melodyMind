# How to Run MelodyMind Project

## Prerequisites

Before running the project, make sure you have:
- Python 3.8 or higher installed
- pip (Python package manager)

## Step-by-Step Instructions

### Option 1: Quick Start (Recommended)

#### For Windows:
1. Open Command Prompt or PowerShell
2. Navigate to the melodymind folder:
   ```bash
   cd E:\Project\MelodyMind\melodymind
   ```
3. Run the batch file:
   ```bash
   run.bat
   ```

#### For Linux/Mac:
1. Open Terminal
2. Navigate to the melodymind folder:
   ```bash
   cd /path/to/MelodyMind/melodymind
   ```
3. Make the script executable (first time only):
   ```bash
   chmod +x run.sh
   ```
4. Run the script:
   ```bash
   ./run.sh
   ```

### Option 2: Manual Setup

#### Step 1: Install Python Dependencies

1. Open Command Prompt/Terminal
2. Navigate to the melodymind folder:
   ```bash
   cd E:\Project\MelodyMind\melodymind
   ```

3. Install required packages:
   ```bash
   pip install flask werkzeug librosa scikit-learn numpy
   ```

   Or install from requirements.txt:
   ```bash
   pip install -r requirements.txt
   ```

#### Step 2: Run the Application

```bash
python app.py
```

### Option 3: Using Virtual Environment (Best Practice)

#### Step 1: Create Virtual Environment

**Windows:**
```bash
cd E:\Project\MelodyMind\melodymind
python -m venv venv
venv\Scripts\activate
```

**Linux/Mac:**
```bash
cd /path/to/MelodyMind/melodymind
python3 -m venv venv
source venv/bin/activate
```

#### Step 2: Install Dependencies

```bash
pip install -r requirements.txt
```

#### Step 3: Run the Application

```bash
python app.py
```

## Accessing the Application

Once the server starts, you'll see:
```
 * Running on http://127.0.0.1:5000
 * Running on http://localhost:5000
```

Open your web browser and go to:
```
http://localhost:5000
```

## Troubleshooting

### Issue: "Module not found" errors

**Solution:** Install missing packages
```bash
pip install flask werkzeug librosa scikit-learn numpy
```

### Issue: "Port 5000 already in use"

**Solution 1:** Stop the process using port 5000
- Windows: Open Task Manager, find Python process, end it
- Linux/Mac: 
  ```bash
  lsof -ti:5000 | xargs kill -9
  ```

**Solution 2:** Use a different port
Edit `app.py` and change the last line:
```python
app.run(debug=True, port=5001)  # Changed from 5000 to 5001
```

### Issue: "Permission denied" on Linux/Mac

**Solution:** Make the script executable
```bash
chmod +x run.sh
```

### Issue: Upload folder not found

**Solution:** The app creates it automatically, but you can create it manually:
```bash
mkdir -p static/uploads
```

### Issue: Database errors

**Solution:** Delete the database and let it recreate:
```bash
rm melodymind.db
python app.py
```

## First Time Setup

1. **Start the server** (follow steps above)

2. **Open browser** to http://localhost:5000

3. **Upload a song:**
   - Go to Home page
   - Fill in Title and Artist
   - Select an MP3 or WAV file
   - Click "Upload Song"

4. **Explore features:**
   - Library: View all songs
   - Playlists: Create and manage playlists
   - Mood Generator: Generate playlists by mood
   - Guitar Tuner: Tune your guitar
   - Virtual Piano: Play piano with keyboard

## Stopping the Server

Press `Ctrl + C` in the terminal/command prompt where the server is running.

## Project Structure

```
melodymind/
├── app.py                 # Main Flask application
├── database.py            # Database operations
├── requirements.txt       # Python dependencies
├── run.bat               # Windows run script
├── run.sh                # Linux/Mac run script
├── models/               # ML models
│   ├── genre_detector.py
│   └── recommender.py
├── static/               # Static files
│   ├── css/
│   ├── js/
│   └── uploads/         # Uploaded songs
├── templates/            # HTML templates
└── melodymind.db        # SQLite database (created automatically)
```

## Required Python Packages

- Flask: Web framework
- Werkzeug: File upload handling
- librosa: Audio analysis
- scikit-learn: Machine learning
- numpy: Numerical operations

## System Requirements

- Python 3.8+
- 2GB RAM minimum
- 500MB free disk space
- Modern web browser (Chrome, Firefox, Edge, Safari)

## Features Available

✅ Music upload and playback
✅ AI-powered recommendations
✅ Mood-based playlist generation
✅ Automatic genre detection
✅ Manual playlist creation
✅ Real-time guitar tuner
✅ Virtual piano (3 octaves)
✅ Continuous playback (SPA)
✅ Queue system
✅ Keyboard shortcuts

## Need Help?

Check these files for more information:
- `README.md` - Full project documentation
- `QUICK_START.md` - Quick reference guide
- `SPA_IMPLEMENTATION.md` - How SPA works
- `PIANO_FIXED.md` - Piano features
- `TEST_SPA.md` - Testing instructions

## Common Commands

**Install dependencies:**
```bash
pip install -r requirements.txt
```

**Run the app:**
```bash
python app.py
```

**Check Python version:**
```bash
python --version
```

**Check installed packages:**
```bash
pip list
```

**Update pip:**
```bash
python -m pip install --upgrade pip
```
