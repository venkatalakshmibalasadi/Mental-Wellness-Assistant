def get_suggestions(mood):
    suggestions = {
        "sad": ["Talk to a friend", "Listen to music"],
        "happy": ["Keep smiling", "Write gratitude journal"],
        "anxious": ["Deep breathing", "Short walk"],
        "neutral": ["Read a book", "Meditate"]
    }
    return suggestions.get(mood, [])