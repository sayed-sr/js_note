// Google => mockapi.io

// 🔹 Select the input box, add button, and task container from HTML
let taskInput = document.querySelector("#taskInput");
let addBtn = document.querySelector(".addBtn");
let todoCtn = document.querySelector(".todoCtn");

// 🔹 MockAPI endpoint (this is where tasks are stored online)
let API = "https://68b2efd1c28940c9e69dbe15.mockapi.io/sayed/api/To_do";

// 🔹 When Add button is clicked → run CREATE
addBtn.addEventListener("click", createTask);

// 🔹 READ → fetch all tasks from API and display them
async function readTasks() {
    let res = await fetch(API);        // Fetch data from API
    let data = await res.json();       // Convert response into JSON
    console.log(data);                 // Debugging output

    if (data) {
        todoCtn.innerHTML = ''; // Clear old tasks before re-rendering

        data.forEach(obj => {   // Loop through each task
            let div = document.createElement('div'); // Create new div
            div.className = 'todo';                  // Add CSS class "todo"
            
            // Add task text + Delete & Edit buttons
            div.innerHTML = ` 
                <p>${obj.name}</p> 
                <div>
                    <button class="delete">Delete</button>
                    <button class="update">Update</button>
                </div>`;

            // Attach DELETE listener
            div.querySelector(".delete").addEventListener("click", () => deleteTask(obj.id));

            // Attach UPDATE listener
            div.querySelector(".update").addEventListener("click", () => updateTask(obj.id, obj.name));

            // Add div to container
            todoCtn.append(div);
        });
    }
}

// 🔹 CREATE → Add new task
async function createTask() {
    let value = taskInput.value.trim();   // Get input text
    if (!value) return;                   // Stop if empty

    let obj = { name: value };            // Task object

    let response = await fetch(API, {
        method: "POST",   // CREATE
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(obj)
    });

    if (response.ok) {
        taskInput.value = '';  // Clear input box
        readTasks();           // Refresh tasks
    }
}

// 🔹 DELETE → Remove task by ID
async function deleteTask(id) {
    let response = await fetch(`${API}/${id}`, {
        method: "DELETE"   // DELETE
    });

    if (response.ok) {
        readTasks();   // Refresh tasks
    }
}

// 🔹 UPDATE → Edit task by ID
async function updateTask(id, oldName) {
    // Ask user for new name, pre-filled with old name
    let newName = prompt("Update your task:", oldName);

    // If cancel or empty → stop
    if (newName === null || newName.trim() === "") return;

    let obj = { name: newName.trim() };

    let response = await fetch(`${API}/${id}`, {
        method: "PUT",   // UPDATE
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(obj)
    });

    if (response.ok) {
        readTasks();   // Refresh tasks
    }
}

// 🔹 READ → Show all tasks when page loads
readTasks();
