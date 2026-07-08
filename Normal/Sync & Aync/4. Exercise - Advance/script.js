// Google => mockapi.io

// 🔹 Select the input box, add button, and task container from HTML
let taskInput = document.querySelector("#taskInput");
let addBtn = document.querySelector(".addBtn");
let todoCtn = document.querySelector(".todoCtn");

// 🔹 MockAPI endpoint
let API = "https://68b2efd1c28940c9e69dbe15.mockapi.io/sayed/api/To_do";

// 🔹 When Add button is clicked → CREATE
addBtn.addEventListener("click", createTask);

// 🔹 READ → fetch all tasks from API and display them
async function readTasks() {
    let res = await fetch(API);       
    let data = await res.json();      
    console.log(data);                

    if (data) {
        todoCtn.innerHTML = ''; 

        data.forEach(obj => {   
    let div = document.createElement('div'); 
    div.className = 'todo';                  

    div.innerHTML = ` 
        <p>${obj.name}</p> 
        <div>
            <button class="delete">Delete</button>
            <button class="edit">Edit</button>
            <button class="save" style="display:none">Save</button>
        </div>`;

    const pTag = div.querySelector("p");
    const editBtn = div.querySelector(".edit");
    const saveBtn = div.querySelector(".save");

    // DELETE listener
    div.querySelector(".delete").addEventListener("click", () => deleteTask(obj.id));

    // EDIT listener → replace <p> with <input>
    editBtn.addEventListener("click", () => {
        const input = document.createElement("input");
        input.value = pTag.textContent;  
        pTag.replaceWith(input);         

        editBtn.style.display = "none";  
        saveBtn.style.display = "inline"; 
    });

    // SAVE listener → PUT updated task
    saveBtn.addEventListener("click", async () => {
        const input = div.querySelector("input");
        const newName = input.value.trim();
        if (!newName) return;

        const objUpdate = { name: newName };

        let response = await fetch(`${API}/${obj.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(objUpdate)
        });

        if (response.ok) {
            // Replace input back with <p> containing new value
            const newP = document.createElement("p");
            newP.textContent = newName;
            input.replaceWith(newP);

            // Show Edit button again & hide Save button
            editBtn.style.display = "inline";
            saveBtn.style.display = "none";
        }
    });

    todoCtn.append(div);
});

    }
}

// 🔹 CREATE → Add new task
async function createTask() {
    let value = taskInput.value.trim();   
    if (!value) return;                   

    let obj = { name: value };            

    let response = await fetch(API, {
        method: "POST",   
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(obj)
    });

    if (response.ok) {
        taskInput.value = '';  
        readTasks();           
    }
}

// 🔹 DELETE → Remove task by ID
async function deleteTask(id) {
    let response = await fetch(`${API}/${id}`, {
        method: "DELETE"   
    });

    if (response.ok) {
        readTasks();   
    }
}

// 🔹 READ → Show all tasks when page loads
readTasks();
