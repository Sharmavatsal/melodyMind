from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

class MusicRecommender:
    def __init__(self, database):
        self.db = database
    
    def get_recommendations(self, user_id, limit=10):
        # Get user's listening history
        history = self.db.get_user_history(user_id, limit=10)
        
        if not history:
            # Return popular songs if no history
            return self.db.get_all_songs()[:limit]
        
        # Get all songs
        all_songs = self.db.get_all_songs()
        
        if len(all_songs) <= len(history):
            return all_songs
        
        # Create feature strings for content-based filtering
        def create_features(song):
            return f"{song['genre']} {song['artist']} {song.get('mood_tag', '')}"
        
        # Get features for user's history
        history_features = [create_features(song) for song in history]
        all_features = [create_features(song) for song in all_songs]
        
        # Calculate TF-IDF
        vectorizer = TfidfVectorizer()
        try:
            all_vectors = vectorizer.fit_transform(all_features)
            history_vectors = vectorizer.transform(history_features)
            
            # Calculate similarity
            similarities = cosine_similarity(history_vectors, all_vectors)
            avg_similarity = np.mean(similarities, axis=0)
            
            # Get song IDs from history to exclude them
            history_ids = {song['id'] for song in history}
            
            # Sort by similarity and filter out already played songs
            song_scores = [(all_songs[i], avg_similarity[i]) 
                          for i in range(len(all_songs)) 
                          if all_songs[i]['id'] not in history_ids]
            
            song_scores.sort(key=lambda x: x[1], reverse=True)
            
            recommendations = [song for song, score in song_scores[:limit]]
            return recommendations
        except Exception as e:
            print(f"Error generating recommendations: {e}")
            # Fallback to genre-based recommendations
            user_genres = [song['genre'] for song in history if song['genre']]
            if user_genres:
                most_common_genre = max(set(user_genres), key=user_genres.count)
                return [s for s in all_songs if s['genre'] == most_common_genre][:limit]
            return all_songs[:limit]
