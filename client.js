const { Namespace } = require("socket.io");

const socket=io('http://localhost:8000');

const form= document.getElementById('send-container');
const messageInput = document.getElementById('messageInp')
const messageContainer=document.querySelector(".container")

const append=(message, position)=>{
    const messageElement = document.createElement('div');
    messageElement.innertext = message;
    messageElement.classList.add('message');
    messageElement.classList.add(position);
    messageContainer.append(messageElement);
}

form.addEventListener('submit', (e)=>{
   e.preventDefault();
const message = messageInput.value;
append(`You: ${message}`, 'right');
socket.emit('send', message);

})

const name=prompt("enter your name to join");
socket.emit('new-user-joined' );



socket.on('user-joined', Name =>{
append(`$ {name}joined the chat`, 'right')
})

socket.on('receive', data =>{
append(`$ {data.message}: ${data.user}`, 'left')
})