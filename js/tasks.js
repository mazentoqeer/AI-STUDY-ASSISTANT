let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];



function addTask(){

    let name =
    document.getElementById("taskName").value;


    let priority =
    document.getElementById("priority").value;



    if(name===""){

        alert("Enter a task first");

        return;

    }



    let task = {

        name:name,
        priority:priority,
        completed:false

    };


    tasks.push(task);


    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );


    displayTasks();


    document.getElementById("taskName").value="";

}



function displayTasks(){


let container =
document.getElementById("taskContainer");


container.innerHTML="";



tasks.forEach((task,index)=>{


container.innerHTML += `


<div class="card">


<h3>
${task.name}
</h3>


<p>
Priority: ${task.priority}
</p>



<button onclick="completeTask(${index})">

${task.completed ? "Completed ✅" : "Complete"}

</button>



<button onclick="deleteTask(${index})">

Delete 🗑️

</button>


</div>


`;



});


}




function completeTask(index){

tasks[index].completed =
!tasks[index].completed;


localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);


displayTasks();


}




function deleteTask(index){

tasks.splice(index,1);


localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);


displayTasks();


}



function goBack(){

window.location.href="../index.html";

}



displayTasks();