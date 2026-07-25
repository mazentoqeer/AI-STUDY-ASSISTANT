console.log("Flashcards JS loaded");
let cards =
JSON.parse(localStorage.getItem("flashcards")) || [];



function addCard(){

    console.log("Add button clicked");


    let question =
    document.getElementById("question").value;


    let answer =
    document.getElementById("answer").value;


    console.log(question);
    console.log(answer);


    if(question === "" || answer === ""){

        alert("Fill both fields");
        return;

    }


    let card = {
        question: question,
        answer: answer
    };


    cards.push(card);


    localStorage.setItem(
        "flashcards",
        JSON.stringify(cards)
    );


    console.log(cards);


    displayCards();


    document.getElementById("question").value="";
    document.getElementById("answer").value="";

}



let card={

question:question,
answer:answer

};



cards.push(card);



localStorage.setItem(
"flashcards",
JSON.stringify(cards)
);



displayCards();



document.getElementById("question").value="";
document.getElementById("answer").value="";


}




function displayCards(){


let container =
document.getElementById("cardsContainer");


container.innerHTML="";



cards.forEach((card,index)=>{


container.innerHTML += `


<div class="card flashcard"
onclick="flipCard(${index})">


<h3 id="card${index}">
❓ ${card.question}
</h3>


<button onclick="event.stopPropagation();deleteCard(${index})">

Delete 🗑️

</button>


</div>


`;

});


}





function flipCard(index){


let card =
document.getElementById("card"+index);


if(card.innerHTML.includes("❓")){


card.innerHTML =
"💡 " + cards[index].answer;


}

else{


card.innerHTML =
"❓ " + cards[index].question;


}


}





function deleteCard(index){


cards.splice(index,1);



localStorage.setItem(
"flashcards",
JSON.stringify(cards)
);



displayCards();


}





function goBack(){

window.location.href="../index.html";

}



displayCards();