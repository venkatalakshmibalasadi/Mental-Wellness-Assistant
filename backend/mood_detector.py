def detect_mood(text):
    text = text.lower()

    if "sad" in text or "depressed" in text:
        return "sad"
    elif "happy" in text:
        return "happy"
    elif "anxious" in text or "stress" in text:
        return "anxious"
    else:
        return "neutral"