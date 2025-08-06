const socket=io('http://localhost:8000')
// get DOM element in respective js variables
const form = document.getElementById('sendContainer');
const messageInput = document.getElementById('messageInp');
const messageContainer = document.querySelector(".container");

var audio=new Audio('ding2-89720.mp3');  // ting tune when message received

// for new message to appear in container 
const append =(message,position)=>{
    const messageElement = document.createElement('div');
    messageElement.innerText=message;
    messageElement.classList.add('message');
    messageElement.classList.add(position);
    messageContainer.append(messageElement);
    if(position=='left'){
        audio.play();
    }
    messageContainer.scrollTop = messageContainer.scrollHeight;
}

// if the form gets the submitted , send server the message
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const message = messageInput.value;
    append(`You: ${message}`,'right');
    socket.emit('send',message);
    messageInput.value = ''

})

// ask new user name and server updated with new user
const namer = prompt("Enter your Name");
socket.emit('new-user-joined',namer);

// if new user joined , other got message
socket.on('user-joined',namer=>{
    append(`${namer} joined the chat`,'right')
})

// when a user sends message other will get on left side
socket.on('receive',data=>{
    append(`${data.name}: ${data.message}`,'left')
})

// if a user left the chat other users are notified
socket.on('left', name => {
    append(`${name} left the chat`, 'right');
});


