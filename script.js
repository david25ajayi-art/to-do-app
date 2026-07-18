const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const themeToggle = document.getElementById("theme-toggle");
const totalTasksElement = document.getElementById("total-tasks");
const emptyStateElement = document.getElementById("empty-state");
const completedTasksElement = document.getElementById("completed-tasks");
const remainingTasksElement = document.getElementById("remaining-tasks");
const clearCompletedButton = document.getElementById("clear-completed");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️ Light Mode";
} else {
    themeToggle.textContent = "🌙 Dark Mode";
}
// Update task counter
function updateTaskCounter() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const remainingTasks = totalTasks - completedTasks;

    totalTasksElement.textContent = totalTasks;
    completedTasksElement.textContent = completedTasks;
    remainingTasksElement.textContent = remainingTasks;
}
function updateEmptyState() {
    if (tasks.length === 0) {
        emptyStateElement.style.display = "block";
    } else {
        emptyStateElement.style.display = "none";
    }
}

// Create and display a task
function createTask(taskObject) {
    const li = document.createElement("li");

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = taskObject.completed;

    // Task text
    const span = document.createElement("span");
    span.textContent = taskObject.text;

    if (taskObject.completed) {
        span.classList.add("completed");
    }

    checkbox.addEventListener("change", function () {
        taskObject.completed = checkbox.checked;

        if (checkbox.checked) {
            span.classList.add("completed");
        } else {
            span.classList.remove("completed");
        }

        localStorage.setItem("tasks", JSON.stringify(tasks));
        updateTaskCounter();
        updateEmptyState();
    });

    // Edit button
    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.classList.add("edit-btn");

    editButton.addEventListener("click", function () {
        const newTask = prompt("Edit your task:", taskObject.text);

        if (newTask !== null && newTask.trim() !== "") {
            taskObject.text = newTask.trim();
            span.textContent = taskObject.text;

            localStorage.setItem("tasks", JSON.stringify(tasks));
        }
    });

    // Delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-btn");

    deleteButton.addEventListener("click", function (event) {
        event.stopPropagation();

        li.remove();

        tasks = tasks.filter(function (item) {
            return item !== taskObject;
        });

        localStorage.setItem("tasks", JSON.stringify(tasks));
        updateTaskCounter();
        updateEmptyState();
    });

    // Add everything to the list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editButton);
    li.appendChild(deleteButton);

    todoList.appendChild(li);
}

// Load saved tasks
tasks.forEach(function (taskObject) {
    createTask(taskObject);
});

updateTaskCounter();
updateEmptyState();

// Add new task
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const task = input.value.trim();

    if (task === "") {
        return;
    }

    const newTask = {
        text: task,
        completed: false
    };

    tasks.push(newTask);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    createTask(newTask);
    updateTaskCounter();
    updateEmptyState();

    input.value = "";
    input.focus();
});
clearCompletedButton.addEventListener("click", function () {

    // Keep only unfinished tasks
    tasks = tasks.filter(function (task) {
        return !task.completed;
    });

    // Save updated tasks
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // Remove everything from the screen
    todoList.innerHTML = "";

    // Add the remaining tasks back
    tasks.forEach(function (task) {
        createTask(task);
    });

    // Update the counter
    updateTaskCounter();
    updateEmptyState();

});
// Theme toggle
themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    }
});