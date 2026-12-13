async function sendMessage() {
    const input = document.getElementById("userInput").value;

    const response = await fetch("https://mental-wellness-assistant.onrender.com/chat", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({message: input})
    });

    const data = await response.json();

    const chatbox = document.getElementById("chatbox");
    chatbox.innerHTML += `<p><b>You:</b> ${input}</p>`;
    chatbox.innerHTML += `<p><b>Bot:</b> Mood: ${data.mood} | Suggestion: ${data.suggestions}</p>`;
}