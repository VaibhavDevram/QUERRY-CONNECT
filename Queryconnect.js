document.addEventListener("DOMContentLoaded", function () {
    const promptInput = document.getElementById("prompt");
    const chatContainer = document.querySelector(".chat-container");
    
    // Function to add user message to chat
    function addUserMessage(message) {
        const userChatBox = document.createElement("div");
        userChatBox.classList.add("user-chat-box");
        userChatBox.innerHTML = `<div class="user-chat-area">${message}</div>`;
        chatContainer.appendChild(userChatBox);
        scrollChatToBottom();
    }
    
    // Function to add AI message to chat
    function addAIMessage(message) {
        const aiChatBox = document.createElement("div");
        aiChatBox.classList.add("ai-chat-box");
        aiChatBox.innerHTML = `<div class="ai-chat-area">${message}</div>`;
        chatContainer.appendChild(aiChatBox);
        scrollChatToBottom();
    }
    
    // Function to handle sending messages
    function sendMessage() {
        const message = promptInput.value.trim();
        if (message === "") return;
        
        addUserMessage(message);
        promptInput.value = "";
        
        fetchGeminiResponse(message);
    }
    
    // Function to fetch response from Gemini AI
    async function fetchGeminiResponse(userMessage) {
        const apiKey = "AIzaSyAO6P81YYDypjLzy8CSnJ54rg5oIjFj80w"; // Replace with your actual key
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateText?key="AIzaSyAO6P81YYDypjLzy8CSnJ54rg5oIjFj80w"
        ${apiKey}`;
        
        const requestBody = {
            contents: [{ parts: [{ text: userMessage }] }]
        };
        
        try {
            const response = await fetch(apiUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(requestBody),
            });
            
            const data = await response.json();
            console.log("API Response:", data); // Debugging

            if (data.candidates && data.candidates.length > 0) {
                const aiResponse = data.candidates[0].content.parts[0].text;
                addAIMessage(aiResponse);
            } else {
                addAIMessage("No valid response from Gemini AI.");
            }
        } catch (error) {
            console.error("Error fetching AI response:", error);
            addAIMessage("Error: Unable to fetch response. Check API key and network.");
        }
    }
    
    // Function to scroll chat to bottom
    function scrollChatToBottom() {
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
    
    // Event listener for Enter key
    promptInput.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            sendMessage();
        }
    });
});
