let time = 25 * 60;

let timerInterval = null;

let sessions =
Number(localStorage.getItem("sessions")) || 0;



const timerDisplay =
document.getElementById("timer");


const sessionDisplay =
document.getElementById("sessions");



function updateTimer(){


let minutes =
Math.floor(time / 60);


let seconds =
time % 60;



timerDisplay.textContent =

`${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;


}




function startTimer(){


if(timerInterval) return;



timerInterval = setInterval(()=>{


time--;


updateTimer();



if(time <= 0){


clearInterval(timerInterval);

timerInterval = null;


sessions++;


localStorage.setItem(
"sessions",
sessions
);



sessionDisplay.textContent =
"Sessions Completed: " + sessions;



alert("🎉 Focus session complete!");



time = 25 * 60;


updateTimer();



}


},1000);



}




function pauseTimer(){


clearInterval(timerInterval);


timerInterval=null;


}




function resetTimer(){


clearInterval(timerInterval);


timerInterval=null;


time=25*60;


updateTimer();


}




function goBack(){

window.location.href="../index.html";

}



updateTimer();


sessionDisplay.textContent =
"Sessions Completed: " + sessions;