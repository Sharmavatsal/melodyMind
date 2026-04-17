# MelodyMind - File Structure Documentation

## 📁 Complete Directory Structure

```
melodymind/
│
├── 📂 app/                          # Main application directory
│   ├── 📂 static/                   # Static assets
│   │   ├── 📂 css/                  # Stylesheets
│   │   │   └── style.css           # Main stylesheet (800+ lines)
│   │   ├── 📂 js/                   # JavaScript files
│   │   │   ├── main.js             # Core functionality
│   │   │   ├── guitar-tuner.js     # Guitar tuner logic
│   │   │   └── virtual-piano.js    # Piano keyboard logic
│   │   └── 📂 uploads/              # Uploaded song files
│   │       └── .gitkeep            # Keep directory in git
│   │
│   ├── 📂 templates/                # HTML templates
│   │   ├── base.html               # Base template with sidebar
│   │   ├── index.html              # Home page
│   │   ├── library.html            # Song library
│   │   ├── playlists.html          # Playlists page
│   │   ├── playlist_detail.html    # Single playlist view
│   │   ├── mood_generator.html     # Mood generator
│   │   ├── guitar_tuner.html       # Guitar tuner
│   │   └── virtual_piano.html      # Virtual piano
│   │
│   ├── 📂 models/                   # ML models
│   │   └── genre_detector.py       # Genre classification
│   │
│   ├── app.py                      # Flask application (main)
│   └── database.py                 # Database schema & init
│
├── 📂 config/                       # Configuration files
│   ├── __init__.py                 # Config package init
│   └── config.py                   # Configuration classes
│
├── 📂 data/                         # Data storage
│   ├── .gitkeep                    # Keep directory in git
│   └── melodymind.db               # SQLite database (generated)
│
├── 📂 docs/                         # Documentation
│   ├── FEATURES_CHECKLIST.md       # Feature verification
│   ├── FILE_STRUCTURE.md           # This file
│   ├── FINAL_SUMMARY.md            # Complete summary
│   ├── PROJECT_COMPLETE.md         # Completion guide
│   ├── README.md                   # Original README
│   ├── SETUP_GUIDE.md              # Setup instructions
│   ├── START_HERE.md               # Quick start
│   └── WELCOME.txt                 # Welcome message
│
├── 📂 logs/                         # Application logs
│   ├── .gitkeep                    # Keep directory in git
│   └── melodymind.log              # Log file (generated)
│
├── .env.example                    # Environment variables template
├── .gitignore                      # Git ignore rules
├── CONTRIBUTING.md                 # Contribution guidelines
├── LICENSE                         # MIT License
├── README.md                       # Main README
├── requirements.txt                # Python dependencies
├── run.bat                         # Windows startup script
├── run.sh                          # Linux/Mac startup script
└── test_setup.py                   # Setup verification script
```

## 📄 File Descriptions

### Root Level Files

| File | Purpose | Type |
|------|---------|------|
| `README.md` | Main project documentation | Markdown |
| `requirements.txt` | Python package dependencies | Text |
| `LICENSE` | MIT License | Text |
| `CONTRIBUTING.md` | Contribution guidelines | Markdown |
| `.gitignore` | Git ignore patterns | Text |
| `.env.example` | Environment variables template | Text |
| `test_setup.py` | Setup verification script | Python |
| `run.sh` | Linux/Mac startup script | Shell |
| `run.bat` | Windows startup script | Batch |

### Application Files (`app/`)

#### Backend
- `app.py` - Main Flask application with routes and API endpoints
- `database.py` - SQLite database schema and initialization

#### ML Models
- `models/genre_detector.py` - Genre classification using librosa and scikit-learn

#### Frontend Templates
- `templates/base.html` - Base template with navigation sidebar
- `templates/index.html` - Home page with recommendations
- `templates/library.html` - Song library with upload form
- `templates/playlists.html` - Playlist management
- `templates/playlist_detail.html` - Individual playlist view
- `templates/mood_generator.html` - Mood-based playlist generator
- `templates/guitar_tuner.html` - Real-time guitar tuner
- `templates/virtual_piano.html` - Virtual piano keyboard

#### Static Assets
- `static/css/style.css` - Complete dark theme styling (800+ lines)
- `static/js/main.js` - Core JavaScript functionality
- `static/js/guitar-tuner.js` - Guitar tuner with Web Audio API
- `static/js/virtual-piano.js` - Virtual piano with Web Audio API
- `static/uploads/` - Directory for uploaded song files

### Configuration (`config/`)

- `config.py` - Configuration classes (Development, Production, Testing)
- `__init__.py` - Package initialization

### Documentation (`docs/`)

| File | Purpose |
|------|---------|
| `FILE_STRUCTURE.md` | This file - complete structure documentation |
| `SETUP_GUIDE.md` | Detailed installation and setup instructions |
| `START_HERE.md` | Quick start guide for beginners |
| `FEATURES_CHECKLIST.md` | Complete feature verification checklist |
| `FINAL_SUMMARY.md` | Comprehensive project summary |
| `PROJECT_COMPLETE.md` | Project completion documentation |
| `WELCOME.txt` | ASCII art welcome message |

### Data & Logs

- `data/` - Database and data file storage
- `logs/` - Application log files

## 🔒 Security & Privacy

### Files NOT in Git (`.gitignore`)

- `__pycache__/` - Python bytecode
- `*.db` - Database files
- `logs/*.log` - Log files
- `app/static/uploads/*` - Uploaded songs
- `app/models/*.pkl` - Trained ML models
- `.env` - Environment variables
- `venv/` - Virtual environment

### Files IN Git

- Source code (`.py`, `.html`, `.css`, `.js`)
- Documentation (`.md`, `.txt`)
- Configuration templates (`.env.example`)
- Empty directory markers (`.gitkeep`)

## 📊 File Statistics

| Category | Count | Lines of Code |
|----------|-------|---------------|
| Python Files | 3 | ~800 |
| HTML Templates | 8 | ~600 |
| JavaScript Files | 3 | ~500 |
| CSS Files | 1 | ~800 |
| Documentation | 8 | ~2000 |
| Configuration | 5 | ~100 |
| **Total** | **28** | **~4800** |

## 🗂️ Directory Purposes

### `/app` - Application Core
Contains all application code, templates, and static assets. This is the main working directory.

### `/config` - Configuration
Centralized configuration management for different environments (development, production, testing).

### `/data` - Data Storage
Database files and any data generated by the application. Excluded from git.

### `/docs` - Documentation
All project documentation, guides, and reference materials.

### `/logs` - Logging
Application logs for debugging and monitoring. Excluded from git.

## 🔄 File Relationships

```
app.py
  ├─→ database.py (database operations)
  ├─→ models/genre_detector.py (ML predictions)
  ├─→ config/config.py (configuration)
  └─→ templates/*.html (rendering)

templates/base.html
  └─→ All other templates (inheritance)

static/css/style.css
  └─→ All templates (styling)

static/js/*.js
  └─→ Specific templates (functionality)
```

## 📝 Naming Conventions

### Python Files
- `snake_case.py` - All Python files
- `__init__.py` - Package initialization

### HTML Templates
- `lowercase.html` - All templates
- `base.html` - Base template
- `*_detail.html` - Detail views

### JavaScript Files
- `kebab-case.js` - All JS files
- `main.js` - Core functionality
- `*-tuner.js` - Specific features

### CSS Files
- `lowercase.css` - All stylesheets
- `style.css` - Main stylesheet

### Documentation
- `UPPERCASE.md` - Important docs
- `PascalCase.md` - Feature docs

## 🚀 Quick Navigation

**Want to:**
- **Start the app?** → `run.bat` or `run.sh`
- **Configure settings?** → `config/config.py`
- **Add a feature?** → `app/app.py`
- **Style the UI?** → `app/static/css/style.css`
- **Add JavaScript?** → `app/static/js/`
- **Read docs?** → `docs/START_HERE.md`
- **Check features?** → `docs/FEATURES_CHECKLIST.md`

## 📦 Generated Files (Not in Repo)

These files are created when you run the application:

- `data/melodymind.db` - SQLite database
- `logs/melodymind.log` - Application logs
- `app/static/uploads/*.mp3` - Uploaded songs
- `app/models/*.pkl` - Trained ML models
- `__pycache__/` - Python bytecode

## 🔧 Maintenance

### Adding New Features

1. **Backend:** Add routes to `app/app.py`
2. **Frontend:** Create template in `app/templates/`
3. **Styling:** Update `app/static/css/style.css`
4. **JavaScript:** Add to `app/static/js/`
5. **Database:** Update `app/database.py`
6. **Config:** Update `config/config.py` if needed
7. **Docs:** Update relevant documentation

### File Organization Best Practices

- ✅ Keep related files together
- ✅ Use descriptive names
- ✅ Follow naming conventions
- ✅ Document new files
- ✅ Update `.gitignore` for sensitive files
- ✅ Keep documentation current

---

**Last Updated:** April 15, 2026  
**Version:** 1.0.0  
**Status:** Complete ✅
