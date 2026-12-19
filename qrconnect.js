let prompt=document.querySelector("#prompt")
let chatContainer=document.querySelector(".chat-container")

function createChatBox(html,classes){
        let div=document.createElement("div")
        div.innerHTML=html
        div.classList.add(classes)
        return div
}

function handlechatResponse(message){
    let html=`<div class="user-chat-area">
                    ${message}
                </div>`
                let userChatBox=createChatBox(html,"user-chat-box")
}               chatContainer.appendChild(userchatbox)


prompt.addEventListener("keydown",(e)=>{
    if(e.key=="Enter"){
        handlechatResponse(prompt.value)
    }
})