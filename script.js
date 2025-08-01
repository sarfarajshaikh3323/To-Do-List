let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

// Add task
function addTask() {
    const input = document.getElementById("inputTask");
    const text = input.value.trim();
    if (text === "") return;

    tasks.push({ text, completed: false });
    input.value = "";
    saveTasks();
    showToast("Task added!");
    renderTasks();
}

// Render tasks
function renderTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (filter === "active") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "flex justify-between items-center bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded shadow group cursor-move";

        li.draggable = true;
        li.ondragstart = () => (dragStart = index);
        li.ondragover = e => e.preventDefault();
        li.ondrop = () => {
            const dragged = tasks.splice(dragStart, 1)[0];
            tasks.splice(index, 0, dragged);
            saveTasks();
            renderTasks();
        };

        li.innerHTML = `
      <div class="flex items-center gap-3">
        <input type="checkbox" ${task.completed ? "checked" : ""} onchange="toggleComplete(${index})" />
        <span contenteditable="true" onblur="editTask(${index}, this.innerText)" class="${task.completed ? 'line-through opacity-70' : ''} outline-none">${task.text}</span>
      </div>
      <button onclick="deleteTask(${index})" class="text-red-500 hover:text-red-700 font-bold transition hidden group-hover:inline">✕</button>
    `;

        list.appendChild(li);
    });
}

// Toggle complete
function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// Delete task
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    showToast("Task deleted");
    renderTasks();
}

// Edit task
function editTask(index, text) {
    tasks[index].text = text.trim();
    saveTasks();
    showToast("Task updated");
}

// Filter
function filterTasks(type) {
    filter = type;
    renderTasks();
}

// Save to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Show toast
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.innerText = message;
    toast.classList.remove("hidden");
    toast.style.opacity = 1;
    setTimeout(() => {
        toast.style.opacity = 0;
        setTimeout(() => toast.classList.add("hidden"), 300);
    }, 2000);
}

// Dark Mode
function toggleDarkMode() {
    document.documentElement.classList.toggle("dark");
}

// Init
let dragStart;
renderTasks();
