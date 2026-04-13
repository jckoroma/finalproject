let tasks = [];

// Add Task
function addTask() {
    let input = document.getElementById("taskInput").value;

    if (input === "") {
        alert("Please enter a task 💗");
        return;
    }

    let priority = document.getElementById("priority").value;
    let important = document.getElementById("important").checked;

    let newTask = {
        id: Date.now(),
        name: input,
        priority: priority,
        isImportant: important,
        isCompleted: false,
        date: new Date().toLocaleDateString()
    };

    tasks.push(newTask);

    // my console log style (your voice)
    console.log("Updated task list:");
    console.log(JSON.stringify(tasks));

    displayTasks();

    document.getElementById("taskInput").value = "";
}

// Display Tasks
function displayTasks() {
    let container = document.getElementById("taskmanager");
    container.innerHTML = "";

    tasks.forEach(task => {

        let div = document.createElement("div");
        div.classList.add("task");

        // important styling
        if (task.isImportant) {
            div.classList.add("important");
        }

        // completed styling
        if (task.isCompleted) {
            div.classList.add("completed");
        }

        div.innerHTML = `
            <p><b>${task.name}</b></p>
            <p>Priority: ${task.priority}</p>
            <p>Date: ${task.date}</p>

            <button onclick="toggleComplete(${task.id})">Done ✔</button>
            <button onclick="deleteTask(${task.id})">Delete ❌</button>
        `;

        container.appendChild(div);
    });
}

// Toggle complete
function toggleComplete(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            task.isCompleted = !task.isCompleted;
        }
        return task;
    });

    console.log("Toggled task:");
    console.log(JSON.stringify(tasks));

    displayTasks();
}

// Delete Task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    console.log("Deleted task:");
    console.log(JSON.stringify(tasks));

    displayTasks();
}