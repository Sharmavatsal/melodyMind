"""
MelodyMind Configuration
"""

import os
from pathlib import Path

# Base directory
BASE_DIR = Path(__file__).parent.parent

class Config:
    """Base configuration"""
    
    # Flask
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'dev-secret-key-change-in-production'
    DEBUG = False
    TESTING = False
    
    # Database
    DATABASE_PATH = os.path.join(BASE_DIR, 'data', 'melodymind.db')
    
    # Upload settings
    UPLOAD_FOLDER = os.path.join(BASE_DIR, 'app', 'static', 'uploads')
    MAX_CONTENT_LENGTH = 50 * 1024 * 1024  # 50MB
    ALLOWED_EXTENSIONS = {'mp3', 'wav', 'ogg', 'flac'}
    
    # ML Model settings
    MODEL_PATH = os.path.join(BASE_DIR, 'app', 'models')
    GENRE_MODEL = 'genre_model.pkl'
    
    # Logging
    LOG_DIR = os.path.join(BASE_DIR, 'logs')
    LOG_FILE = 'melodymind.log'
    LOG_LEVEL = 'INFO'
    
    # Audio processing
    AUDIO_SAMPLE_RATE = 22050
    AUDIO_DURATION = 30  # seconds
    
    # Recommendation settings
    RECOMMENDATION_LIMIT = 10
    HISTORY_DAYS = 7
    
    # Playlist settings
    MOOD_PLAYLIST_SIZE = 20
    
class DevelopmentConfig(Config):
    """Development configuration"""
    DEBUG = True
    LOG_LEVEL = 'DEBUG'

class ProductionConfig(Config):
    """Production configuration"""
    DEBUG = False
    LOG_LEVEL = 'WARNING'
    
class TestingConfig(Config):
    """Testing configuration"""
    TESTING = True
    DATABASE_PATH = ':memory:'

# Configuration dictionary
config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'testing': TestingConfig,
    'default': DevelopmentConfig
}
