let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";


function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (!text) return;

  tasks.push({
    id: Date.now(),
    text: text,
    completed: false
  });

  input.value = "";
  saveAndRender();
}


function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveAndRender();
}


function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveAndRender();
}


function setFilter(f) {
  filter = f;
  render();
}


function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}


function render() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let filteredTasks = tasks;

  if (filter === "active") {
    filteredTasks = tasks.filter(t => !t.completed);
  } else if (filter === "completed") {
    filteredTasks = tasks.filter(t => t.completed);
  }

  filteredTasks.forEach(task => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span onclick="toggleTask(${task.id})" class="${task.completed ? 'completed' : ''}">
        ${task.text}
      </span>
      <button class="delete-btn" onclick="deleteTask(${task.id})">X</button>
    `;

    list.appendChild(li);
  });
}


render();
