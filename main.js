let todos = [];

function addTask() {
    const input = document.querySelector("#task-input");
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("タスクを入力してください");
        return;
    }

    const newTodo = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    todos.push(newTodo);
    input.value = "";
    render();
}

document.addEventListener("DOMContentLoaded", function() {
    const taskInput = document.querySelector("#task-input");
    if (taskInput) {
        taskInput.addEventListener("keypress", function(e) {
            if (e.key === "Enter") {
                addTask();
            }
        });
    }
});

function toggleComplete(id) {
    for (let i = 0; i < todos.length; i++) {
        if (todos[i].id === id) {
            todos[i].completed = !todos[i].completed;
            break;
        }
    }
    render();
}

function deleteTask(id) {
    for (let i = 0; i < todos.length; i++) {
        if (todos[i].id === id) {
            todos.splice(i, 1);
            break;
        }
    }
    render();
}

function render() {
    const listContainer = document.querySelector("#task-list");
    const emptyMsg = document.querySelector("#empty-msg");

    listContainer.innerHTML = "";

    if (todos.length === 0) {
        emptyMsg.style.display = "block";
    } else {
        emptyMsg.style.display = "none";
    }

    let completedCount = 0;

    for (let i = 0; i < todos.length; i++) {
        const todo = todos[i];

        if (todo.completed) {
            completedCount++;
        }

        const li = document.createElement("li");
        li.innerHTML = `
            <div class="task-content" onclick="toggleComplete(${todo.id})">
                <input type="checkbox" ${todo.completed ? "checked" : ""}>
                <span class="task-text ${todo.completed ? "completed" : ""}">${todo.text}</span>
            </div>
            <button class="delete-btn" onclick="deleteTask(${todo.id})">削除</button>
        `;

        listContainer.appendChild(li);
    }

    document.querySelector("#total-count").textContent = todos.length;
    document.querySelector("#completed-count").textContent = completedCount;
}