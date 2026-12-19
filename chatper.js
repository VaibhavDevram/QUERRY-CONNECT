function sendMessage() {
    let input = document.getElementById("messageInput");
    let messageText = input.value.trim();
    if (messageText === "") return;
    
    let chatBox = document.getElementById("chatBox");
    let message = document.createElement("div");
    message.classList.add("message", "sent");
    message.textContent = messageText;
    chatBox.appendChild(message);
    chatBox.scrollTop = chatBox.scrollHeight;
    
    input.value = "";
    setTimeout(receiveMessage, 1000);
}

function receiveMessage() {
    let chatBox = document.getElementById("chatBox");
    let message = document.createElement("div");
    message.classList.add("message", "received");
    message.textContent = "rasika: I received your message!";
    chatBox.appendChild(message);
    chatBox.scrollTop = chatBox.scrollHeight;
}
