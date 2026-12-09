import test from "node:test";
import assert from "node:assert/strict";
import {
  isNonBlank,
  createTask,
  loadTasks,
  saveTasks,
  addTask,
  toggleTask,
  deleteTask,
  STORAGE_KEY,
} from "./taskUtils.js";

function createMockStorage(initial = {}) {
  const store = { ...initial };
  return {
    getItem(key) {
      return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null;
    },
    setItem(key, value) {
      store[key] = String(value);
    },
    _dump() {
      return { ...store };
    },
  };
}

test("isNonBlank rejects empty and whitespace-only text", () => {
  assert.equal(isNonBlank(""), false);
  assert.equal(isNonBlank("   "), false);
  assert.equal(isNonBlank("  hi  "), true);
});

test("createTask trims text and starts uncompleted with a unique id", () => {
  const task = createTask("  Buy milk  ");
  assert.equal(task.text, "Buy milk");
  assert.equal(task.completed, false);
  assert.ok(task.id);
});

test("loadTasks returns an empty array when localStorage has no data", () => {
  const storage = createMockStorage();
  assert.deepEqual(loadTasks(storage), []);
});

test("loadTasks returns an empty array when localStorage has corrupted non-JSON data", () => {
  const storage = createMockStorage({ [STORAGE_KEY]: "{not valid json::" });
  assert.deepEqual(loadTasks(storage), []);
});

test("loadTasks restores previously saved tasks and completion states", () => {
  const saved = [
    { id: "1", text: "Task A", completed: false },
    { id: "2", text: "Task B", completed: true },
  ];
  const storage = createMockStorage({ [STORAGE_KEY]: JSON.stringify(saved) });
  assert.deepEqual(loadTasks(storage), saved);
});

test("addTask appends a new unchecked task and ignores blank/whitespace input", () => {
  let tasks = [];
  tasks = addTask(tasks, "Write report");
  assert.equal(tasks.length, 1);
  assert.equal(tasks[0].text, "Write report");
  assert.equal(tasks[0].completed, false);

  const afterBlank = addTask(tasks, "");
  assert.equal(afterBlank.length, 1);

  const afterWhitespace = addTask(tasks, "    ");
  assert.equal(afterWhitespace.length, 1);
});

test("addTask trims leading and trailing whitespace before storing", () => {
  const tasks = addTask([], "   Pay bills   ");
  assert.equal(tasks[0].text, "Pay bills");
});

test("toggleTask flips completed state and toggling twice restores the original state", () => {
  let tasks = addTask([], "Clean house");
  const id = tasks[0].id;

  tasks = toggleTask(tasks, id);
  assert.equal(tasks[0].completed, true);

  tasks = toggleTask(tasks, id);
  assert.equal(tasks[0].completed, false);

  tasks = toggleTask(tasks, id);
  tasks = toggleTask(tasks, id);
  tasks = toggleTask(tasks, id);
  assert.equal(tasks[0].completed, true);
});

test("deleteTask removes the specified task and leaves others untouched", () => {
  let tasks = addTask([], "Task 1");
  tasks = addTask(tasks, "Task 2");
  const [first, second] = tasks;

  tasks = deleteTask(tasks, first.id);
  assert.equal(tasks.length, 1);
  assert.equal(tasks[0].id, second.id);
});

test("deleting the last remaining task leaves an empty list and persists an empty array", () => {
  const storage = createMockStorage();
  let tasks = addTask([], "Only task");
  saveTasks(storage, tasks);

  tasks = deleteTask(tasks, tasks[0].id);
  saveTasks(storage, tasks);

  assert.deepEqual(tasks, []);
  assert.deepEqual(JSON.parse(storage.getItem(STORAGE_KEY)), []);
});

test("saveTasks persists the full task list as JSON", () => {
  const storage = createMockStorage();
  const tasks = addTask([], "Persisted task");
  saveTasks(storage, tasks);

  const reloaded = loadTasks(storage);
  assert.deepEqual(reloaded, tasks);
});
