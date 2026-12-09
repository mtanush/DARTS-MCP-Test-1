// Pure, DOM-free task-list logic shared by the browser app and the test suite.

const STORAGE_KEY = "tasks";

function generateId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

function isNonBlank(text) {
  return typeof text === "string" && text.trim().length > 0;
}

function createTask(text) {
  return {
    id: generateId(),
    text: text.trim(),
    completed: false,
  };
}

function loadTasks(storage) {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (task) =>
        task &&
        typeof task.id !== "undefined" &&
        typeof task.text === "string" &&
        typeof task.completed === "boolean"
    );
  } catch (error) {
    return [];
  }
}

function saveTasks(storage, tasks) {
  storage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function addTask(tasks, text) {
  if (!isNonBlank(text)) {
    return tasks;
  }
  return [...tasks, createTask(text)];
}

function toggleTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
}

function deleteTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export {
  STORAGE_KEY,
  isNonBlank,
  createTask,
  loadTasks,
  saveTasks,
  addTask,
  toggleTask,
  deleteTask,
};
