import random

WELLNESS_DATA = {
    "happy": {
        "message": "I'm glad you're feeling happy! Keep enjoying these positive moments.",
        "affirmation": "I welcome happiness and appreciate the good things in my life.",
        "suggestions": [
            "Share your happiness with someone you care about.",
            "Write down what made you happy today.",
            "Celebrate your small achievements.",
            "Try a creative activity.",
            "Spend time with loved ones.",
            "Take a picture of a beautiful moment.",
            "Practice gratitude.",
            "Enjoy your favourite music."
        ]
    },

    "sad": {
        "message": "I'm sorry things feel difficult right now. You don't have to face everything at once.",
        "affirmation": "My feelings are valid, and I deserve kindness and care.",
        "suggestions": [
            "Talk to someone you trust.",
            "Listen to comforting music.",
            "Write your feelings in a journal.",
            "Take a gentle walk.",
            "Give yourself time to rest.",
            "Try a small activity you enjoy.",
            "Spend time in a comfortable place.",
            "Remember that feelings can change."
        ]
    },

    "stressed": {
        "message": "It sounds like you have a lot on your mind. Let's take things one step at a time.",
        "affirmation": "I can slow down and handle one thing at a time.",
        "suggestions": [
            "Take a short break.",
            "Make a simple priority list.",
            "Try gentle breathing.",
            "Drink some water.",
            "Step away from your screen for a while.",
            "Listen to calming music.",
            "Talk with someone supportive.",
            "Take a short walk."
        ]
    },

    "anxious": {
        "message": "Feeling anxious can be uncomfortable. You don't have to figure everything out right now. Let's focus on this moment.",
        "affirmation": "I can face this moment slowly. I am allowed to pause and ask for support.",
        "suggestions": [
            "Talk to someone who makes you feel safe.",
            "Try a calming activity such as colouring or listening to soft music.",
            "Write down your worries and possible next steps.",
            "Take a gentle walk in a comfortable place.",
            "Try slow breathing without forcing your breath.",
            "Use the 5-4-3-2-1 grounding exercise.",
            "Take a break from overwhelming information.",
            "Focus on one manageable task."
        ]
    },

    "tired": {
        "message": "It sounds like you may need some rest. Give yourself permission to slow down.",
        "affirmation": "Rest is important, and I deserve time to recharge.",
        "suggestions": [
            "Take a short rest.",
            "Drink enough water.",
            "Try a gentle stretch.",
            "Reduce unnecessary tasks.",
            "Get some fresh air.",
            "Create a relaxing bedtime routine.",
            "Listen to peaceful music.",
            "Give yourself a break."
        ]
    },

    "angry": {
        "message": "It sounds like something has upset you. Your feelings matter. Let's give you some space to process them.",
        "affirmation": "I can acknowledge my feelings and choose how to respond.",
        "suggestions": [
            "Pause before responding to the situation.",
            "Take some quiet time.",
            "Write down what upset you.",
            "Try gentle breathing.",
            "Go for a walk if comfortable.",
            "Talk to someone you trust.",
            "Listen to calming music.",
            "Think about what you need right now."
        ]
    },

    "lonely": {
        "message": "Feeling lonely can be difficult. You deserve connection, care, and understanding.",
        "affirmation": "I am worthy of connection and kindness.",
        "suggestions": [
            "Message a friend or family member.",
            "Spend time with someone you trust.",
            "Join a community activity.",
            "Try a hobby you enjoy.",
            "Spend some time outdoors.",
            "Write down your thoughts.",
            "Call someone you miss.",
            "Be kind to yourself."
        ]
    },

    "bored": {
        "message": "Sometimes we all need something new to refresh our minds.",
        "affirmation": "I am open to discovering new interests and experiences.",
        "suggestions": [
            "Try a new hobby.",
            "Read something interesting.",
            "Listen to a new playlist.",
            "Learn a small new skill.",
            "Organize your space.",
            "Try a creative activity.",
            "Go for a walk.",
            "Connect with a friend."
        ]
    },

    "frustrated": {
        "message": "It can be frustrating when things don't go as expected. Give yourself a moment.",
        "affirmation": "I can learn from challenges without being too hard on myself.",
        "suggestions": [
            "Take a short break.",
            "Identify what is bothering you.",
            "Break the problem into smaller steps.",
            "Ask someone for a different perspective.",
            "Try a relaxing activity.",
            "Focus on what you can control.",
            "Write down possible solutions.",
            "Give yourself some time."
        ]
    },

    "overwhelmed": {
        "message": "It sounds like everything may be happening at once. You don't need to solve everything today.",
        "affirmation": "One small step is enough for now.",
        "suggestions": [
            "Choose one small task to start with.",
            "Take a short break.",
            "Write down everything on your mind.",
            "Ask someone for help.",
            "Set realistic expectations.",
            "Try a grounding exercise.",
            "Take a few quiet moments.",
            "Focus on the present."
        ]
    },

    "calm": {
        "message": "It's lovely that you're feeling calm. Enjoy this peaceful moment.",
        "affirmation": "I welcome peace and balance into my life.",
        "suggestions": [
            "Continue your relaxing routine.",
            "Practice gratitude.",
            "Enjoy some quiet time.",
            "Spend time in nature.",
            "Try meditation if you enjoy it.",
            "Read something inspiring.",
            "Listen to peaceful music.",
            "Write down what helps you feel balanced."
        ]
    },

    "motivated": {
        "message": "That's wonderful! Use this motivation to take one positive step toward your goals.",
        "affirmation": "I believe in my ability to grow and make progress.",
        "suggestions": [
            "Set one achievable goal.",
            "Create a simple action plan.",
            "Celebrate your progress.",
            "Learn something new.",
            "Organize your tasks.",
            "Take action on a small idea.",
            "Stay consistent.",
            "Remember to balance work and rest."
        ]
    },

    "neutral": {
        "message": "Thank you for checking in. It's okay to feel neutral. How about taking a moment for yourself?",
        "affirmation": "I accept how I feel today and give myself room to grow.",
        "suggestions": [
            "Take a few deep, comfortable breaths.",
            "Drink a glass of water.",
            "Listen to your favourite song.",
            "Take a short walk.",
            "Write down one thing you appreciate.",
            "Spend time doing something you enjoy.",
            "Connect with someone you care about.",
            "Take a moment to relax."
        ]
    }
}


def get_suggestions(mood):
    mood = str(mood).lower().strip()
    data = WELLNESS_DATA.get(mood, WELLNESS_DATA["neutral"])

    return random.sample(
        data["suggestions"],
        k=min(6, len(data["suggestions"]))
    )


def get_supportive_message(mood):
    mood = str(mood).lower().strip()
    data = WELLNESS_DATA.get(mood, WELLNESS_DATA["neutral"])

    return data["message"]


def get_affirmation(mood):
    mood = str(mood).lower().strip()
    data = WELLNESS_DATA.get(mood, WELLNESS_DATA["neutral"])

    return data["affirmation"]