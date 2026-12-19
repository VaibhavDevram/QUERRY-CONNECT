document.addEventListener("DOMContentLoaded", function () {
    const promptInput = document.getElementById("prompt");
    const chatContainer = document.querySelector(".chat-container");
    
    function sendMessage() {
        const message = promptInput.value.trim();
        if (message === "") return;
        
        // Create user message box
        const userMessageBox = document.createElement("div");
        userMessageBox.classList.add("user-chat-box");
        
        const userMessageArea = document.createElement("div");
        userMessageArea.classList.add("user-chat-area");
        userMessageArea.textContent = message;
        
        userMessageBox.appendChild(userMessageArea);
        chatContainer.appendChild(userMessageBox);
        
        promptInput.value = "";
        
        // Auto-scroll to the latest message
        chatContainer.scrollTop = chatContainer.scrollHeight;
        
        // Simulate AI response
        setTimeout(() => {
            const aiMessageBox = document.createElement("div");
            aiMessageBox.classList.add("ai-chat-box");
            
            const aiMessageArea = document.createElement("div");
            aiMessageArea.classList.add("ai-chat-area");
            aiMessageArea.textContent = "This is a simulated AI response.";
            
            aiMessageBox.appendChild(aiMessageArea);
            chatContainer.appendChild(aiMessageBox);
            
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }, 1000);
    }
    
    promptInput.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            sendMessage();
        }
    });
});


























