from flask import Flask, request, jsonify
from mood_detector import detect_mood
from suggestions import get_suggestions
from mood_tracker import save_mood

app = Flask(__name__)

@app.route('/chat', methods=['POST'])
def chat():
    user_input = request.json.get("message")

    mood = detect_mood(user_input)
    suggestions = get_suggestions(mood)

    save_mood(user_input, mood)

    return jsonify({
        "mood": mood,
        "suggestions": suggestions
    })

if __name__ == '__main__':
    app.run(debug=True)