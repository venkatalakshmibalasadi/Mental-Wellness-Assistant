import os
import json
import urllib.request
import urllib.error
import time
from flask import Flask, request, jsonify
from flask_cors import CORS

from mood_detector import detect_mood
from suggestions import (
    get_suggestions,
    get_supportive_message,
    get_affirmation
)
from mood_tracker import save_mood

app = Flask(__name__)
CORS(app)

GEMINI_API_URL = (
    "https://generativelanguage.googleapis.com/v1beta/"
    "models/gemini-3.5-flash-lite:generateContent"
)




def generate_ai_response(user_input, mood, style, length, conversation_history=None):

    api_key = os.environ.get("GEMINI_API_KEY")

    if not api_key:
        raise ValueError("GEMINI_API_KEY is not configured.")

    personalities = {
        "friendly": "Be friendly, warm and supportive.",
        "calm": "Be calm, gentle, caring and reassuring.",
        "professional": "Be professional, clear and respectful.",
        "motivational": "Be positive, encouraging and motivational."
    }

    lengths = {
        "short": "Give a brief response in 2-3 sentences.",
        "balanced": "Give a helpful response in 4-6 sentences.",
        "detailed": "Give a detailed and thoughtful response with practical advice."
    }

    system_prompt = f"""
You are MindCare AI, a caring mental wellness assistant.

Your role:
- Understand the user's feelings.
- Respond empathetically and naturally.
- Offer practical, safe emotional support.
- Never judge the user.
- Never diagnose mental health conditions.
- Encourage professional help when appropriate.
- Remember previous messages in this conversation.
- Use previous context for follow-up questions.
- Never invent information.
- Distinguish facts from assumptions.
- Do not repeat generic suggestions.

Detected mood: {mood}

Personality: {personalities[style]}
Response length: {lengths[length]}

Respond directly to the latest user message.
"""

    contents = []

    if conversation_history:
        for item in conversation_history[-10:]:
            role = item.get("role")

            if role == "assistant":
                role = "model"

            if role in ["user", "model"]:
                content = str(item.get("content", "")).strip()

                if content:
                    contents.append({
                        "role": role,
                        "parts": [{"text": content}]
                    })

    contents.append({
        "role": "user",
        "parts": [{"text": user_input}]
    })

    payload = {
        "systemInstruction": {
            "parts": [{"text": system_prompt}]
        },
        "contents": contents,
        "generationConfig": {
            "temperature": 0.7,
            "maxOutputTokens": 700
        }
    }

    req = urllib.request.Request(
        GEMINI_API_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key
        },
        method="POST"
    )

    retryable_errors = [429, 500, 502, 503, 504]

    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=60) as response:
                result = json.loads(response.read().decode("utf-8"))

            answer = result["candidates"][0]["content"]["parts"][0]["text"]

            return answer.strip()

        except urllib.error.HTTPError as error:
            error_details = error.read().decode(
                "utf-8", errors="replace"
            )

            app.logger.error(
                "Gemini API error %s: %s",
                error.code,
                error_details
            )

            if error.code not in retryable_errors or attempt == 2:
                raise

            wait_time = 2 ** (attempt + 1)

            app.logger.warning(
                "Gemini temporarily unavailable. "
                "Retrying in %s seconds (attempt %s/3).",
                wait_time,
                attempt + 1
            )

            time.sleep(wait_time)

        except (KeyError, IndexError, TypeError) as error:
            app.logger.exception("Invalid Gemini response")
            raise RuntimeError(
                "Gemini returned an unexpected response."
            ) from error

    raise RuntimeError("Gemini is temporarily unavailable.")



@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "MindCare AI API is running!"
    })


@app.route("/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json(silent=True) or {}
        

        user_input = data.get("message", "")
        conversation_history = data.get("conversation_history", [])

        if not isinstance(user_input, str) or not user_input.strip():
            return jsonify({
                "error": "Please enter a valid message."
            }), 400

        user_input = user_input.strip()

        response_style = data.get("response_style", "friendly")
        response_length = data.get("response_length", "balanced")

        allowed_styles = [
            "friendly", "calm", "professional", "motivational"
        ]

        allowed_lengths = [
            "short", "balanced", "detailed"
        ]

        if response_style not in allowed_styles:
            response_style = "friendly"

        if response_length not in allowed_lengths:
            response_length = "balanced"

        # Detect mood using the existing mood detector
        mood = detect_mood(user_input)

        # Preserve existing wellness suggestions and affirmation
        suggestions = get_suggestions(mood)
        affirmation = get_affirmation(mood)

        # Generate a genuine AI response using Gemini
        try:
            supportive_message = generate_ai_response(
    user_input,
    mood,
    response_style,
    response_length,
    conversation_history
)
            ai_powered = True

        except Exception:
            app.logger.exception("Gemini AI generation failed")

            # Keep the existing chatbot working if Gemini is unavailable
            supportive_message = get_supportive_message(mood)
            ai_powered = False

        if response_length == "short":
            suggestions = suggestions[:2]

        save_mood(user_input, mood)

        return jsonify({
            "mood": mood,
            "supportive_message": supportive_message,
            "affirmation": affirmation,
            "suggestions": suggestions,
            "ai_powered": ai_powered
        })

    except Exception:
        app.logger.exception("Error processing chat message")

        return jsonify({
            "error": "Something went wrong. Please try again."
        }), 500


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
