function sendMessage() {
    let input = document.getElementById("chatInput");
    let message = input.value.trim();
    if (message === "") return;

    let chatBox = document.getElementById("chatBox");
    let msgElement = document.createElement("div");
    msgElement.classList.add("message", "user-message");
    msgElement.innerHTML = `<span>${message}</span> 
        <img class="profile user-profile" src="https://via.placeholder.com/40/0000FF/FFFFFF?text=U" alt="User">`;
    chatBox.appendChild(msgElement);
    chatBox.scrollTop = chatBox.scrollHeight;

    input.value = "";
    
    setTimeout(alexReply, 1000);
}

function alexReply() {
    let responses = ["Hello", " Hello,How can i help you? "];
    let reply = responses[Math.floor(Math.random() * responses.length)];

    let chatBox = document.getElementById("chatBox");
    let msgElement = document.createElement("div");
    msgElement.classList.add("message", "alex-message");
    msgElement.innerHTML = `<img class="profile alex-profile" 
        src="https://cdn-icons-png.flaticon.com/512/4712/4712034.png" alt="Alex"> 
        <span>${reply}</span>`;
    chatBox.appendChild(msgElement);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function clearChat() {
    document.getElementById("chatBox").innerHTML = "";
}