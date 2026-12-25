let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");
    li.innerHTML = `
      <span>${task.text}</span>
      <div class="actions">
        <button class="complete-btn" onclick="toggleTask(${index})">✓</button>
        <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
      </div>`;
    list.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (input.value.trim() === "") return alert("Please enter a task");
  tasks.push({ text: input.value, completed: false });
  input.value = "";
  saveTasks(); renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks(); renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks(); renderTasks();
}

document.getElementById("taskInput").addEventListener("keypress", function(e){
  if(e.key === "Enter") addTask();
});

renderTasks();