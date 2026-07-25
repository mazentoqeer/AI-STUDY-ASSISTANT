let chat =
JSON.parse(localStorage.getItem("chat")) || [];



const chatBox =
document.getElementById("chatBox");



function displayChat(){


chatBox.innerHTML="";


chat.forEach(message=>{


chatBox.innerHTML += `

<div class="${message.type}">

${message.text}

</div>

`;


});


chatBox.scrollTop =
chatBox.scrollHeight;


}




function sendQuestion(){


let input =
document.getElementById("userQuestion");


let question =
input.value.trim();



if(question===""){

return;

}



chat.push({

type:"user",
text:"You: " + question

});



let answer =
generateAnswer(question);



chat.push({

type:"ai",
text:"AI: " + answer

});



localStorage.setItem(
"chat",
JSON.stringify(chat)
);



displayChat();



input.value="";

}




function generateAnswer(question){


question =
question.toLowerCase();



if(question.includes("photosynthesis")){

return "Photosynthesis is the process where plants convert sunlight, water and carbon dioxide into glucose and oxygen.";

}



if(question.includes("gravity")){

return "Gravity is the force that attracts objects with mass toward each other.";

}



if(question.includes("python")){

return "Python is a beginner-friendly programming language used for AI, automation and software development.";

}



return "I understand your question. A full AI model will be connected here soon!";

}




function clearChat(){


chat=[];


localStorage.removeItem("chat");


displayChat();


}



function goBack(){

window.location.href="../index.html";

}



displayChat();