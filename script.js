function startDating(){
    alert( "Welcome to LuvLoop" );
}

function followUser(){
    alert("Profile liked");
}

function likeMatch(){
    alert("You matched successfully")
}

function sendMessage(){
    let input = document.getElementById("messgeInpt");
    let chatbox = document.getElementById("chatBox");
    if (input.value === ""){
        alert("Type a message");
        return;
    }

    let newMessage = document.createElement("p");
    newMessage.classList.add("message");
    newMessage.innerText = input.value;
    chatbox.appendChild(newMessage);
    input.value = "";
}