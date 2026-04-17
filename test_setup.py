#!/usr/bin/env python3
"""
MelodyMind Setup Test Script
Run this to verify your installation is correct
"""

import sys
import os

def test_imports():
    """Test if all required packages are installed"""
    print("Testing package imports...")
    
    packages = {
        'flask': 'Flask',
        'librosa': 'librosa',
        'sklearn': 'scikit-learn',
        'numpy': 'numpy',
        'pandas': 'pandas',
        'joblib': 'joblib',
        'soundfile': 'soundfile'
    }
    
    failed = []
    
    for module, package in packages.items():
        try:
            __import__(module)
            print(f"  ✓ {package}")
        except ImportError:
            print(f"  ✗ {package} - NOT INSTALLED")
            failed.append(package)
    
    if failed:
        print(f"\n❌ Missing packages: {', '.join(failed)}")
        print("Run: pip install -r requirements.txt")
        return False
    
    print("\n✅ All packages installed correctly!")
    return True

def test_directory_structure():
    """Test if all required directories exist"""
    print("\nTesting directory structure...")
    
    required_dirs = [
        'app',
        'app/static',
        'app/static/css',
        'app/static/js',
        'app/static/uploads',
        'app/templates',
        'app/models'
    ]
    
    missing = []
    
    for dir_path in required_dirs:
        if os.path.exists(dir_path):
            print(f"  ✓ {dir_path}")
        else:
            print(f"  ✗ {dir_path} - MISSING")
            missing.append(dir_path)
    
    if missing:
        print(f"\n❌ Missing directories: {', '.join(missing)}")
        return False
    
    print("\n✅ All directories exist!")
    return True

def test_files():
    """Test if all required files exist"""
    print("\nTesting required files...")
    
    required_files = [
        'app/app.py',
        'app/database.py',
        'app/models/genre_detector.py',
        'app/static/css/style.css',
        'app/static/js/main.js',
        'app/static/js/guitar-tuner.js',
        'app/static/js/virtual-piano.js',
        'app/templates/base.html',
        'app/templates/index.html',
        'app/templates/library.html',
        'app/templates/playlists.html',
        'app/templates/playlist_detail.html',
        'app/templates/mood_generator.html',
        'app/templates/guitar_tuner.html',
        'app/templates/virtual_piano.html',
        'requirements.txt',
        'README.md'
    ]
    
    missing = []
    
    for file_path in required_files:
        if os.path.exists(file_path):
            print(f"  ✓ {file_path}")
        else:
            print(f"  ✗ {file_path} - MISSING")
            missing.append(file_path)
    
    if missing:
        print(f"\n❌ Missing files: {', '.join(missing)}")
        return False
    
    print("\n✅ All files exist!")
    return True

def test_database():
    """Test database initialization"""
    print("\nTesting database...")
    
    try:
        sys.path.insert(0, 'app')
        from database import init_db, get_db
        
        # Initialize database
        init_db()
        print("  ✓ Database initialized")
        
        # Test connection
        conn = get_db()
        cursor = conn.cursor()
        
        # Check tables
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table'")
        tables = [row[0] for row in cursor.fetchall()]
        
        required_tables = ['songs', 'playlists', 'playlist_songs', 'play_history']
        
        for table in required_tables:
            if table in tables:
                print(f"  ✓ Table '{table}' exists")
            else:
                print(f"  ✗ Table '{table}' missing")
                return False
        
        conn.close()
        
        print("\n✅ Database setup correctly!")
        return True
        
    except Exception as e:
        print(f"\n❌ Database error: {e}")
        return False

def main():
    """Run all tests"""
    print("=" * 60)
    print("MelodyMind Setup Test")
    print("=" * 60)
    print()
    
    tests = [
        test_imports,
        test_directory_structure,
        test_files,
        test_database
    ]
    
    results = []
    
    for test in tests:
        try:
            result = test()
            results.append(result)
        except Exception as e:
            print(f"\n❌ Test failed with error: {e}")
            results.append(False)
        print()
    
    print("=" * 60)
    
    if all(results):
        print("🎉 ALL TESTS PASSED!")
        print()
        print("Your MelodyMind installation is ready!")
        print()
        print("Next steps:")
        print("  1. cd app")
        print("  2. python app.py")
        print("  3. Open http://localhost:5000 in your browser")
        print()
        print("See START_HERE.md for detailed instructions.")
    else:
        print("❌ SOME TESTS FAILED")
        print()
        print("Please fix the issues above and run this script again.")
        print("See SETUP_GUIDE.md for help.")
    
    print("=" * 60)

if __name__ == '__main__':
    main()
