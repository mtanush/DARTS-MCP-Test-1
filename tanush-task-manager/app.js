import {
  isNonBlank,
  loadTasks,
  saveTasks,
  addTask,
  toggleTask,
  deleteTask,
} from "./taskUtils.js";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");

let tasks = loadTasks(window.localStorage);

function persist() {
  saveTasks(window.localStorage, tasks);
}

function renderTasks() {
  list.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-item";
    item.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-item__checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark "${task.text}" as complete`);
    checkbox.addEventListener("change", () => handleToggleTask(task.id));

    const label = document.createElement("span");
    label.className = "task-item__label";
    if (task.completed) {
      label.classList.add("task-item__label--completed");
    }
    label.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "task-item__delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("aria-label", `Delete "${task.text}"`);
    deleteBtn.addEventListener("click", () => handleDeleteTask(task.id));

    item.appendChild(checkbox);
    item.appendChild(label);
    item.appendChild(deleteBtn);
    list.appendChild(item);
  });

  emptyState.classList.toggle("empty-state--hidden", tasks.length > 0);
}

function handleAddTask() {
  const text = input.value;
  if (!isNonBlank(text)) {
    return;
  }
  tasks = addTask(tasks, text);
  persist();
  renderTasks();
  input.value = "";
  input.focus();
}

function handleToggleTask(id) {
  tasks = toggleTask(tasks, id);
  persist();
  renderTasks();
}

function handleDeleteTask(id) {
  tasks = deleteTask(tasks, id);
  persist();
  renderTasks();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  handleAddTask();
});

renderTasks();
