const API_URL = "https://mental-wellness-assistant-1.onrender.com/chat";

const inputField = document.getElementById("userInput");
const chatbox = document.getElementById("chatbox");
const sendButton = document.getElementById("sendButton");

// DISPLAY CHAT MESSAGE
function addMessage(sender, message, type) {
    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${type}`;

    const senderName = document.createElement("strong");
    senderName.textContent = sender;

    const messageText = document.createElement("p");
    messageText.textContent = message;

    messageDiv.appendChild(senderName);
    messageDiv.appendChild(messageText);

    chatbox.appendChild(messageDiv);

    // Save message in the active conversation
    if (activeConversation) {
        activeConversation.messages.push({
            sender: sender,
            message: message
        });

        localStorage.setItem(
            "chatHistory",
            JSON.stringify(chatHistory)
        );

        updateChatHistory();
    }

    chatbox.scrollTop = chatbox.scrollHeight;

    return messageDiv;
}
// TYPING INDICATOR
function showTyping() {
    removeTyping();

    const typing = document.createElement("div");
    typing.className = "typing-indicator";
    typing.id = "typingIndicator";
    typing.textContent = "MindCare AI is typing...";

    chatbox.appendChild(typing);
    chatbox.scrollTop = chatbox.scrollHeight;
}

function removeTyping() {
    const typing = document.getElementById("typingIndicator");

    if (typing) {
        typing.remove();
    }
}

// MOOD HISTORY

// CHAT HISTORY STORAGE
let chatHistory = [];
let activeConversation = null;

try {
    const savedHistory = JSON.parse(localStorage.getItem("chatHistory")) || [];

    if (Array.isArray(savedHistory)) {
        // Convert old individual messages into conversations
        if (savedHistory.length > 0 && !savedHistory[0].messages) {
            savedHistory.forEach(item => {
                if (item.sender === "You") {
                    chatHistory.push({
                        id: String(Date.now()) + Math.random(),
                        date: item.date,
                        messages: [item]
                    });
                } else if (
                    chatHistory.length > 0 &&
                    chatHistory[chatHistory.length - 1].messages.length === 1
                ) {
                    chatHistory[chatHistory.length - 1].messages.push(item);
                } else {
                    chatHistory.push({
                        id: String(Date.now()) + Math.random(),
                        date: item.date,
                        messages: [item]
                    });
                }
            });

            localStorage.setItem("chatHistory", JSON.stringify(chatHistory));
        } else {
            chatHistory = savedHistory;
        }
    }
} catch (error) {
    chatHistory = [];
}

// DISPLAY CHAT HISTORY
function updateChatHistory() {
    const historyList = document.getElementById("chatHistoryList");

    if (!historyList) return;

    historyList.innerHTML = "";

    if (chatHistory.length === 0) {
        historyList.innerHTML =
            '<p class="empty-history">Your conversations will appear here.</p>';
        return;
    }

    chatHistory.slice().reverse().forEach(conversation => {
        const card = document.createElement("div");
        card.className = "history-item conversation-card";

        const heading = document.createElement("h3");
        heading.textContent = "💜 Conversation";

        const date = document.createElement("small");
        date.textContent = conversation.date;

        card.appendChild(heading);
        card.appendChild(date);

        conversation.messages.forEach(item => {
            const messageDiv = document.createElement("div");

            const sender = document.createElement("strong");
            sender.textContent = item.sender;

            const message = document.createElement("p");
            message.textContent = item.message;

            messageDiv.appendChild(sender);
            messageDiv.appendChild(message);
            card.appendChild(messageDiv);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "🗑 Delete Conversation";
        deleteButton.className = "delete-history-btn";

        deleteButton.addEventListener("click", function() {
            if (confirm("Delete this complete conversation?")) {
                chatHistory = chatHistory.filter(
                    item => item.id !== conversation.id
                );

                localStorage.setItem(
                    "chatHistory",
                    JSON.stringify(chatHistory)
                );

                updateChatHistory();
            }
        });

        card.appendChild(deleteButton);
        historyList.appendChild(card);
    });
}

// CLEAR ALL CONVERSATIONS
const clearAllButton = document.getElementById("clearAllHistory");

if (clearAllButton) {
    clearAllButton.addEventListener("click", function() {
        if (chatHistory.length === 0) {
            alert("No chat history to clear.");
            return;
        }

        if (confirm("Are you sure you want to delete ALL chat history?")) {
            chatHistory = [];
            localStorage.setItem("chatHistory", JSON.stringify(chatHistory));
            updateChatHistory();
        }
    });
}
// MOOD DATA STORAGE
let moodData = [];

try {
    moodData = JSON.parse(localStorage.getItem("moodData")) || [];

    if (!Array.isArray(moodData)) {
        moodData = [];
    }
} catch (error) {
    moodData = [];
}

// SAVE MOOD
function saveMood(mood) {
    const now = new Date();

    moodData.push({
        mood: mood,
        date: now.toLocaleString(),
        timestamp: now.toISOString()
    });

    localStorage.setItem("moodData", JSON.stringify(moodData));

    updateMoodDashboard();
}
// CLEAR MOOD HISTORY
document.getElementById("clearMoodHistory").addEventListener("click", function () {
    if (confirm("Are you sure you want to delete all mood history?")) {
        moodData = [];
        localStorage.removeItem("moodData");
        updateMoodDashboard();
        alert("Mood history cleared successfully!");
    }
});
// ADVANCED MOOD ANALYTICS
function updateMoodAnalytics() {

    const distribution = document.getElementById("moodDistribution");
    const weeklyTrends = document.getElementById("weeklyMoodTrends");
    const frequentMood = document.getElementById("mostFrequentMood");
    const analyticsTotal = document.getElementById("analyticsTotalChats");
    const insight = document.getElementById("personalizedInsight");

    if (!distribution || !weeklyTrends) return;

    const total = moodData.length;

    analyticsTotal.textContent = total;

    if (total === 0) {
        distribution.innerHTML = "<p>No mood data available yet.</p>";
        weeklyTrends.innerHTML = "<p>Your weekly trends will appear here.</p>";
        frequentMood.textContent = "--";
        insight.textContent = "Start chatting to discover your mood patterns.";
        return;
    }

    // MOOD DISTRIBUTION
    const moodCounts = {};

    moodData.forEach(item => {
        moodCounts[item.mood] = (moodCounts[item.mood] || 0) + 1;
    });

    distribution.innerHTML = "";

    Object.entries(moodCounts).forEach(([mood, count]) => {

        const percentage = Math.round((count / total) * 100);

        const item = document.createElement("div");
        item.className = "analytics-bar-item";

        item.innerHTML = `
            <div class="analytics-bar-label">
                <span>${mood}</span>
                <span>${percentage}%</span>
            </div>
            <div class="analytics-bar-track">
                <div class="analytics-bar-fill" style="width:${percentage}%"></div>
            </div>
        `;

        distribution.appendChild(item);
    });

    // MOST FREQUENT MOOD
    const mostFrequent = Object.entries(moodCounts)
        .sort((a, b) => b[1] - a[1])[0];

    frequentMood.textContent = mostFrequent[0];

    // WEEKLY MOOD TRENDS
    const today = new Date();
    const weeklyCounts = {};

    for (let i = 6; i >= 0; i--) {
        const day = new Date(today);
        day.setDate(today.getDate() - i);

        const key = day.toLocaleDateString();

        weeklyCounts[key] = {
            label: day.toLocaleDateString("en-US", { weekday: "short" }),
            count: 0
        };
    }

    moodData.forEach(item => {
        const date = item.timestamp
            ? new Date(item.timestamp)
            : new Date(item.date);

        if (isNaN(date.getTime())) return;

        const key = date.toLocaleDateString();

        if (weeklyCounts[key]) {
            weeklyCounts[key].count++;
        }
    });

    weeklyTrends.innerHTML = "";

    Object.values(weeklyCounts).forEach(day => {

        const percentage = total
            ? (day.count / Math.max(1, ...Object.values(weeklyCounts).map(d => d.count))) * 100
            : 0;

        const item = document.createElement("div");
        item.className = "weekly-bar-item";

        item.innerHTML = `
            <span>${day.label}</span>
            <div class="weekly-bar-track">
                <div class="weekly-bar-fill" style="height:${percentage}%"></div>
            </div>
            <small>${day.count}</small>
        `;

        weeklyTrends.appendChild(item);
    });

    // PERSONALIZED INSIGHT
    const percentage = Math.round((mostFrequent[1] / total) * 100);

    insight.textContent =
        `Your most frequently recorded mood is ${mostFrequent[0]}. It represents ${percentage}% of your recorded moods. Keep checking in with yourself!`;
}
// UPDATE DASHBOARD
function updateMoodDashboard() {
    const totalChats = document.getElementById("totalChats");
    const happyCount = document.getElementById("happyCount");
    const sadCount = document.getElementById("sadCount");
    const stressedCount = document.getElementById("stressedCount");
    const moodHistory = document.getElementById("moodHistory");

    totalChats.textContent = moodData.length;

    happyCount.textContent = moodData.filter(
        item => item.mood === "happy"
    ).length;

    sadCount.textContent = moodData.filter(
        item => item.mood === "sad"
    ).length;

    stressedCount.textContent = moodData.filter(
        item => ["stressed", "anxious"].includes(item.mood)
    ).length;

    moodHistory.innerHTML = "";

    if (moodData.length === 0) {
        moodHistory.innerHTML =
            '<p class="empty-history">Your mood history will appear here after your conversations.</p>';
        return;
    }

    moodData.slice().reverse().forEach(item => {
        const historyItem = document.createElement("div");
        historyItem.className = "history-item";

        const moodText = document.createElement("span");
        moodText.textContent = "💜 " + item.mood;

        const dateText = document.createElement("span");
        dateText.textContent = item.date;

        historyItem.appendChild(moodText);
        historyItem.appendChild(dateText);

        moodHistory.appendChild(historyItem);
        updateMoodAnalytics();
    });
}

// SEND CHAT MESSAGE
async function sendMessage() {
    const message = inputField.value.trim();

    if (!message || sendButton.disabled) {
        return;
    }

    // Create a conversation only when needed
if (!activeConversation) {
    activeConversation = {
        id: String(Date.now()) + Math.random(),
        date: new Date().toLocaleString(),
        messages: []
    };

    chatHistory.push(activeConversation);

    localStorage.setItem(
        "chatHistory",
        JSON.stringify(chatHistory)
    );
}

// Display user message
addMessage("You", message, "user-message");

    // Clear input
    inputField.value = "";

    // Disable button while processing
    sendButton.disabled = true;

    showTyping();

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
    message: message,

    response_style: localStorage.getItem("mindCareSettings")
        ? JSON.parse(localStorage.getItem("mindCareSettings")).responseStyle || "friendly"
        : "friendly",

    response_length: localStorage.getItem("mindCareSettings")
        ? JSON.parse(localStorage.getItem("mindCareSettings")).responseLength || "balanced"
        : "balanced",

    conversation_history: activeConversation.messages
        .slice(0, -1)
        .map(item => ({
            role: item.sender === "You" ? "user" : "assistant",
            content: item.message
        }))
})
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Server error: " + response.status);
        }

        if (data.error) {
            throw new Error(data.error);
        }

        removeTyping();

        const suggestions = Array.isArray(data.suggestions)
            ? data.suggestions.map(item => "• " + item).join("\n")
            : "";

        const botResponse = [
            data.supportive_message || "I'm here to listen.",
            "",
            data.affirmation
                ? "💜 " + data.affirmation
                : "",
            "",
            suggestions
                ? "Suggestions:\n" + suggestions
                : ""
        ].filter(Boolean).join("\n");

        // Display AI response
        addMessage("MindCare AI 💜", botResponse, "bot-message");

        // Save mood
        if (data.mood) {
            saveMood(data.mood);
        }

    } catch (error) {
        removeTyping();

        console.error("Chat error:", error);

        addMessage(
            "MindCare AI 💜",
            "Sorry, I couldn't connect to the server. " +
            error.message +
            "\n\nPlease check whether the Flask backend is running.",
            "bot-message"
        );

    } finally {
    sendButton.disabled = false;
    inputField.focus();
}
}

// SEND BUTTON
// SEND BUTTON
sendButton.addEventListener("click", function(event) {
    event.preventDefault();
    sendMessage();
});

// ENTER KEY
inputField.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        sendMessage();
    }
});

// SIDEBAR ACTIVE NAVIGATION
// PAGE NAVIGATION
const navLinks = document.querySelectorAll(".nav-link");

const homePage = document.getElementById("home-page");
const historyPage = document.getElementById("history-page");
const settingsPage = document.getElementById("settings-page");

function showPage(pageName) {
    homePage.style.display = "none";
    historyPage.style.display = "none";
    settingsPage.style.display = "none";

    if (pageName === "home") {
        homePage.style.display = "block";
    } 
    else if (pageName === "history") {
        historyPage.style.display = "block";
    } 
    else if (pageName === "settings") {
        settingsPage.style.display = "block";
    }

    navLinks.forEach(link => link.classList.remove("active"));

    const activeLink = document.querySelector(
        `[data-page="${pageName}-page"]`
    );

    if (activeLink) {
        activeLink.classList.add("active");
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

navLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        if (this.dataset.action === "chat") {
            event.preventDefault();
            showPage("home");
            document.getElementById("chat-section").scrollIntoView({
                behavior: "smooth"
            });
            this.classList.add("active");
            return;
        }

        if (this.dataset.page === "home-page") {
            event.preventDefault();
            showPage("home");
        }

        if (this.dataset.page === "history-page") {
            event.preventDefault();
            showPage("history");
        }

        if (this.dataset.page === "settings-page") {
            event.preventDefault();
            showPage("settings");
        }
    });
});

// SETTINGS FUNCTIONALITY

const settingsElements = {
    responseStyle: document.getElementById("responseStyle"),
    responseLength: document.getElementById("responseLength"),
    moodReminder: document.getElementById("moodReminder"),
    affirmationReminder: document.getElementById("affirmationReminder"),
    themePreference: document.getElementById("themePreference"),
    fontSize: document.getElementById("fontSize")
};

// Load saved settings
function loadSettings() {
    const saved = JSON.parse(localStorage.getItem("mindCareSettings") || "{}");

    Object.keys(settingsElements).forEach(key => {
        const element = settingsElements[key];

        if (!element) return;

        if (element.type === "checkbox") {
            element.checked = saved[key] ?? false;
        } else if (saved[key] !== undefined) {
            element.value = saved[key];
        }
    });
}

// Save settings
document.getElementById("saveSettings").addEventListener("click", function () {
    const settings = {};

    Object.keys(settingsElements).forEach(key => {
        const element = settingsElements[key];

        if (element.type === "checkbox") {
            settings[key] = element.checked;
        } else {
            settings[key] = element.value;
        }
    });

    localStorage.setItem("mindCareSettings", JSON.stringify(settings));

    applyAppearance();

    document.getElementById("settingsMessage").textContent =
        "Settings saved successfully! 💜";
});

// Apply appearance
function applyAppearance() {
    const theme = settingsElements.themePreference.value;
    const font = settingsElements.fontSize.value;

    document.body.classList.toggle("light-mode", theme === "light");

    document.body.style.fontSize =
        font === "small" ? "14px" :
        font === "large" ? "18px" : "16px";
}

// Initialize
loadSettings();
applyAppearance();

// PRIVACY & SECURITY

document.getElementById("privacyClearChat").addEventListener("click", function () {
    if (confirm("Are you sure you want to delete all chat history?")) {
        chatHistory = [];
        localStorage.removeItem("chatHistory");
        updateChatHistory();
        alert("Chat history cleared successfully! 💜");
    }
});

document.getElementById("privacyClearMood").addEventListener("click", function () {
    if (confirm("Are you sure you want to delete all mood history?")) {
        moodData = [];
        localStorage.removeItem("moodData");
        updateMoodDashboard();
        alert("Mood history cleared successfully! 💜");
    }
});

// NOTIFICATION REMINDERS

async function enableMindCareNotifications() {
    if (!("Notification" in window)) {
        alert("Your browser does not support notifications.");
        return false;
    }

    if (Notification.permission === "granted") return true;

    const permission = await Notification.requestPermission();
    return permission === "granted";
}

document.getElementById("saveSettings").addEventListener("click", async function () {
    const moodEnabled = document.getElementById("moodReminder").checked;
    const affirmationEnabled = document.getElementById("affirmationReminder").checked;

    if (moodEnabled || affirmationEnabled) {
        const allowed = await enableMindCareNotifications();

        if (!allowed) {
            alert("Please allow browser notifications to receive reminders.");
        }
    }
});

// AUTOMATIC DAILY REMINDERS

function checkMindCareReminders() {
    if (!("Notification" in window) ||
        Notification.permission !== "granted") {
        return;
    }

    const moodEnabled = document.getElementById("moodReminder").checked;
    const affirmationEnabled = document.getElementById("affirmationReminder").checked;
    const reminderTime = document.getElementById("reminderTime").value;

    if (!reminderTime) return;

    const now = new Date();
    const currentTime =
        String(now.getHours()).padStart(2, "0") + ":" +
        String(now.getMinutes()).padStart(2, "0");

    if (currentTime !== reminderTime) return;

    const today = now.toLocaleDateString();

    if (moodEnabled) {
        const key = "moodReminderSent_" + today;

        if (!localStorage.getItem(key)) {
            new Notification("MindCare AI 💜", {
                body: "Take a moment to check in with your mood today."
            });

            localStorage.setItem(key, "true");
        }
    }

    if (affirmationEnabled) {
        const key = "affirmationReminderSent_" + today;

        if (!localStorage.getItem(key)) {
            new Notification("Daily Affirmation 💜", {
                body: "You are strong, capable, and worthy of happiness!"
            });

            localStorage.setItem(key, "true");
        }
    }
}


// INITIAL DASHBOARD LOAD
updateMoodDashboard();
updateChatHistory();

console.log("MINDCARE SCRIPT LOADED");
