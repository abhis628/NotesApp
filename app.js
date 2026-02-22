
let notes=JSON.parse(localStorage.getItem("notes"))|| [];

const  container=document.getElementById("notesContainer");

function saveNotes(){
    localStorage.setItem("notes",JSON.stringify(notes));

}

function addNote(){
    const title=document.getElementById("title").value;
    const text=document.getElementById("note").value;

    if(!title||!text)return alert("Fill both fields");

    const noteObj={
        id:Date.now(),
        title,text
    };

    notes.push(noteObj);
    saveNotes();
    renserNotes();

    document.getElementById("title").value="";
    document.getElementById("note").value="";
}

function renserNotes(){
    container.innerHTML="";

    notes.forEach(note => {
        const div=document.createElement("div");
        div.className="note-card";
        div.innerHTML=`
        <button onclick="deleteNote(${note.id})"></button>
        <h3>${note.title}</h3>
        <p>${note.text}</p>
        `;

        container.appendChild(div);
    });

}
function deleteNote(id){
    notes=notes.filter(n=>n.id!==id);
    saveNotes();
    renserNotes();
}

renserNotes();

