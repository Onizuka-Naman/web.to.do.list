document.addEventListener("DOMContentLoaded", () => {

    // DOM Elements
    const taskInput = document.getElementById("taskInput");
    const prioritySelect = document.getElementById("priority");
    const dueDateInput = document.getElementById("dueDate");
    const addBtn = document.getElementById("addBtn");
    const taskList = document.getElementById("taskList");

    // Load tasks from Local Storage
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let draggedIndex = null;

    // ================================
    // Event Listeners
    // ================================
    addBtn.addEventListener("click", addTask);

    // ================================
    // Functions
    // ================================
    function addTask() {
        const text = taskInput.value.trim();
        const priority = prioritySelect.value;
        const date = dueDateInput.value;

        if (text === "") {
            alert("Task cannot be empty");
            return;
        }

        tasks.push({
            text,
            priority,
            date,
            completed: false
        });

        saveTasks();
        renderTasks();

        // Reset inputs
        taskInput.value = "";
        prioritySelect.value = "Medium";
        dueDateInput.value = "";
    }

    function deleteTask(index) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    }

    function toggleComplete(index) {
        tasks[index].completed = !tasks[index].completed;
        saveTasks();
        renderTasks();
    }

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function renderTasks() {
        taskList.innerHTML = "";

        tasks.forEach((task, index) => {
            const li = document.createElement("li");
            li.draggable = true;
            li.classList.add(`priority-${task.priority}`);
            if (task.completed) li.classList.add("completed");

            li.innerHTML = `
                <div class="task-info">
                    <strong>${task.text}</strong><br>
                    <small>
                        Priority: ${task.priority} |
                        Due: ${task.date || "N/A"}
                    </small>
                </div>
                <div class="actions">
                    <button class="complete">✓</button>
                    <button class="delete">✕</button>
                </div>
            `;

            // Button events
            li.querySelector(".complete")
                .addEventListener("click", () => toggleComplete(index));

            li.querySelector(".delete")
                .addEventListener("click", () => deleteTask(index));

            // Drag & Drop events
            li.addEventListener("dragstart", () => draggedIndex = index);
            li.addEventListener("dragover", e => e.preventDefault());
            li.addEventListener("drop", () => dropTask(index));

            taskList.appendChild(li);
        });
    }

    function dropTask(targetIndex) {
        const draggedTask = tasks[draggedIndex];
        tasks.splice(draggedIndex, 1);
        tasks.splice(targetIndex, 0, draggedTask);
        saveTasks();
        renderTasks();
    }

    // Initial Render
    renderTasks();
});
