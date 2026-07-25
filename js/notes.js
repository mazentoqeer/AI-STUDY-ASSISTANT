let notes = JSON.parse(localStorage.getItem("notes")) || [];



function saveNote(){

    let title =
    document.getElementById("noteTitle").value;


    let content =
    document.getElementById("noteContent").value;


    if(title === "" || content === ""){

        alert("Please fill both fields");

        return;

    }


    let note = {

        title:title,
        content:content,
        date:new Date().toLocaleDateString()

    };


    notes.push(note);


    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );


    displayNotes();


    document.getElementById("noteTitle").value="";
    document.getElementById("noteContent").value="";

}



function displayNotes(){

    let container =
    document.getElementById("notesContainer");


    container.innerHTML="";


    notes.forEach((note,index)=>{


        container.innerHTML += `

        <div class="card">

            <h3>${note.title}</h3>

            <p>${note.content}</p>

            <small>${note.date}</small>

            <br><br>

            <button onclick="deleteNote(${index})">
                Delete
            </button>

        </div>

        `;


    });

}



function deleteNote(index){

    notes.splice(index,1);


    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );


    displayNotes();

}



function goBack(){

    window.location.href="../index.html";

}



displayNotes();