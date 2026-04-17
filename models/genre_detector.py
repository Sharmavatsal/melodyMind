import librosa
import numpy as np
import pickle
import os
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler

class GenreDetector:
    def __init__(self, model_path='models/genre_model.pkl'):
        self.model_path = model_path
        self.model = None
        self.scaler = None
        self.load_model()
    
    def extract_features(self, audio_path):
        try:
            y, sr = librosa.load(audio_path, duration=30)
            
            # Extract features
            mfccs = np.mean(librosa.feature.mfcc(y=y, sr=sr, n_mfcc=13), axis=1)
            chroma = np.mean(librosa.feature.chroma_stft(y=y, sr=sr), axis=1)
            spectral_contrast = np.mean(librosa.feature.spectral_contrast(y=y, sr=sr), axis=1)
            zcr = np.mean(librosa.feature.zero_crossing_rate(y))
            spectral_centroid = np.mean(librosa.feature.spectral_centroid(y=y, sr=sr))
            
            features = np.concatenate([mfccs, chroma, spectral_contrast, [zcr, spectral_centroid]])
            return features
        except Exception as e:
            print(f"Error extracting features: {e}")
            return None
    
    def load_model(self):
        if os.path.exists(self.model_path):
            try:
                with open(self.model_path, 'rb') as f:
                    data = pickle.load(f)
                    self.model = data['model']
                    self.scaler = data['scaler']
            except Exception as e:
                print(f"Error loading model: {e}")
                self.model = None
    
    def detect_genre(self, audio_path):
        if self.model is None:
            # Return default genre if model not trained
            return 'Unknown'
        
        features = self.extract_features(audio_path)
        if features is None:
            return 'Unknown'
        
        try:
            features_scaled = self.scaler.transform([features])
            genre = self.model.predict(features_scaled)[0]
            return genre
        except Exception as e:
            print(f"Error predicting genre: {e}")
            return 'Unknown'
    
    def train_model(self, audio_files, labels):
        """Train the genre detection model with audio files and their labels"""
        features_list = []
        valid_labels = []
        
        for audio_path, label in zip(audio_files, labels):
            features = self.extract_features(audio_path)
            if features is not None:
                features_list.append(features)
                valid_labels.append(label)
        
        if len(features_list) == 0:
            print("No valid features extracted")
            return False
        
        X = np.array(features_list)
        y = np.array(valid_labels)
        
        self.scaler = StandardScaler()
        X_scaled = self.scaler.fit_transform(X)
        
        self.model = RandomForestClassifier(n_estimators=100, random_state=42)
        self.model.fit(X_scaled, y)
        
        # Save model
        os.makedirs(os.path.dirname(self.model_path), exist_ok=True)
        with open(self.model_path, 'wb') as f:
            pickle.dump({'model': self.model, 'scaler': self.scaler}, f)
        
        return True
