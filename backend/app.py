from flask import Flask, request, jsonify
from flask_cors import CORS

from mood_detector import detect_mood
from suggestions import get_suggestions
from mood_tracker import save_mood

app = Flask(__name__)

CORS(app)

@app.route("/")
def home():
    return jsonify({
        "message": "Mental Wellness Assistant API is running!"
    })

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json(silent=True) or {}
    user_input = data.get("message", "").strip()

    if not user_input:
        return jsonify({"error": "Message is required"}), 400

    mood = detect_mood(user_input)
    suggestions = get_suggestions(mood)

    save_mood(user_input, mood)

    return jsonify({
        "mood": mood,
        "suggestions": suggestions
    })

if __name__ == "__main__":
    app.run(debug=True)