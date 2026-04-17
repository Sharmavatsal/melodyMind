import librosa
import numpy as np
from sklearn.ensemble import RandomForestClassifier
import joblib
import os

class GenreDetector:
    def __init__(self):
        self.model = None
        self.model_path = 'models/genre_model.pkl'
        
        # Genre mapping
        self.genres = ['pop', 'rock', 'jazz', 'classical', 'electronic', 'hip-hop', 'country', 'blues']
        
    def extract_features(self, audio_path):
        """Extract audio features using librosa"""
        try:
            # Load audio file
            y, sr = librosa.load(audio_path, duration=30)
            
            # Extract features
            # MFCCs (Mel-frequency cepstral coefficients)
            mfccs = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=13)
            mfccs_mean = np.mean(mfccs, axis=1)
            mfccs_std = np.std(mfccs, axis=1)
            
            # Chroma features
            chroma = librosa.feature.chroma_stft(y=y, sr=sr)
            chroma_mean = np.mean(chroma, axis=1)
            
            # Spectral contrast
            contrast = librosa.feature.spectral_contrast(y=y, sr=sr)
            contrast_mean = np.mean(contrast, axis=1)
            
            # Zero crossing rate
            zcr = librosa.feature.zero_crossing_rate(y)
            zcr_mean = np.mean(zcr)
            
            # Spectral centroid
            spectral_centroid = librosa.feature.spectral_centroid(y=y, sr=sr)
            spectral_centroid_mean = np.mean(spectral_centroid)
            
            # Tempo
            tempo, _ = librosa.beat.beat_track(y=y, sr=sr)
            
            # Combine all features
            features = np.concatenate([
                mfccs_mean,
                mfccs_std,
                chroma_mean,
                contrast_mean,
                [zcr_mean, spectral_centroid_mean, tempo]
            ])
            
            return features
            
        except Exception as e:
            print(f"Error extracting features: {e}")
            return None
    
    def train_model(self, X_train, y_train):
        """Train the genre classification model"""
        self.model = RandomForestClassifier(n_estimators=100, random_state=42)
        self.model.fit(X_train, y_train)
        joblib.dump(self.model, self.model_path)
        print("Model trained and saved!")
    
    def load_model(self):
        """Load pre-trained model"""
        if os.path.exists(self.model_path):
            self.model = joblib.load(self.model_path)
            return True
        return False
    
    def predict_genre(self, audio_path):
        """Predict genre of an audio file"""
        # Try to load model
        if self.model is None:
            if not self.load_model():
                # Return a simple rule-based prediction if no model exists
                return self._simple_genre_detection(audio_path)
        
        # Extract features
        features = self.extract_features(audio_path)
        if features is None:
            return 'unknown'
        
        # Predict
        features = features.reshape(1, -1)
        prediction = self.model.predict(features)[0]
        return prediction
    
    def _simple_genre_detection(self, audio_path):
        """Simple rule-based genre detection when no model is available"""
        try:
            y, sr = librosa.load(audio_path, duration=30)
            
            # Get tempo
            tempo, _ = librosa.beat.beat_track(y=y, sr=sr)
            
            # Get spectral centroid (brightness)
            spectral_centroid = np.mean(librosa.feature.spectral_centroid(y=y, sr=sr))
            
            # Simple rules
            if tempo > 140:
                return 'electronic'
            elif tempo > 120:
                return 'pop'
            elif tempo > 100:
                return 'rock'
            elif tempo > 80:
                return 'jazz'
            else:
                return 'classical'
                
        except Exception as e:
            print(f"Error in simple detection: {e}")
            return 'unknown'

# Initialize detector
detector = GenreDetector()
