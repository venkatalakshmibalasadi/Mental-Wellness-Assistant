import json
from datetime import datetime

def save_mood(text, mood):
    data = {
        "text": text,
        "mood": mood,
        "time": str(datetime.now())
    }

    with open("moods.json", "a") as f:
        f.write(json.dumps(data) + "\n")