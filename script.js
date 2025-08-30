const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const summary = document.getElementById("summary");

// Show today's date
function updateDate() {
  const dateEl = document.getElementById("date");
  const today = new Date();
  dateEl.textContent = today.toDateString();
}
updateDate();

// Add Task
function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return;

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = text;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.onchange = () => {
    li.classList.toggle("completed");
    updateSummary();
  };

  const actions = document.createElement("div");
  actions.className = "actions";

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.onclick = () => {
    const newText = prompt("Edit task:", span.textContent);
    if (newText) span.textContent = newText;
  };

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.className = "delete";
  delBtn.onclick = () => {
    li.remove();
    updateSummary();
  };

  actions.appendChild(editBtn);
  actions.appendChild(delBtn);

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(actions);

  taskList.appendChild(li);
  taskInput.value = "";
  updateSummary();
}

// Update summary
function updateSummary() {
  const items = taskList.querySelectorAll("li");
  summary.textContent = items.length + " item(s)";
}

// Clear completed
function clearCompleted() {
  document.querySelectorAll("li.completed").forEach(li => li.remove());
  updateSummary();
}

// Filter tasks
function filterTasks(filter) {
  document.querySelectorAll("#filters button").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");

  const tasks = taskList.querySelectorAll("li");
  tasks.forEach(task => {
    if (filter === "all") task.style.display = "flex";
    else if (filter === "active") task.style.display = task.classList.contains("completed") ? "none" : "flex";
    else if (filter === "completed") task.style.display = task.classList.contains("completed") ? "flex" : "none";
  });
}

//  Enter key support
taskInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});
