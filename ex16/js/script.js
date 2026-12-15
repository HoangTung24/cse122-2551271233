"use strict";

(function () {
  const STORAGE_KEY = "cse122_ex16_todos";

  const DEFAULT_TASKS = [
    { id: 1, title: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, title: "Làm bài tập CSS Grid", done: false },
    { id: 3, title: "Quay video OBS nộp bài", done: false },
  ];

  const formEl = document.getElementById("todo-form");
  const inputEl = document.getElementById("todo-input");
  const errorEl = document.getElementById("todo-error");
  const listEl = document.getElementById("todo-list");
  const countEl = document.getElementById("remaining-count");

  let tasks = loadTasks();

  function loadTasks() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        return DEFAULT_TASKS.map(function (item) {
          return Object.assign({}, item);
        });
      }
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    } catch (_err) {
      // Fallback to default tasks if localStorage is unavailable
    }
    return DEFAULT_TASKS.map(function (item) {
      return Object.assign({}, item);
    });
  }

  function saveTasks() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (_err) {
      // Ignore storage quota errors
    }
  }

  function showError(message) {
    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  function clearError() {
    errorEl.textContent = "";
    errorEl.hidden = true;
  }

  function updateRemainingCount() {
    const remaining = tasks.filter(function (task) {
      return !task.done;
    }).length;
    countEl.textContent = `Còn ${remaining} việc chưa hoàn thành`;
  }

  function renderTasks() {
    listEl.textContent = "";

    if (tasks.length === 0) {
      const emptyLi = document.createElement("li");
      emptyLi.className = "empty-state";
      emptyLi.textContent = "Chưa có công việc nào. Hãy thêm việc mới ở phía trên!";
      listEl.appendChild(emptyLi);
      updateRemainingCount();
      return;
    }

    const fragment = document.createDocumentFragment();

    tasks.forEach(function (task) {
      const li = document.createElement("li");
      li.className = task.done ? "todo-item is-done" : "todo-item";
      li.dataset.id = String(task.id);

      const checkbox = document.createElement("button");
      checkbox.type = "button";
      checkbox.className = "todo-checkbox";
      checkbox.setAttribute("aria-pressed", String(task.done));
      checkbox.setAttribute(
        "aria-label",
        task.done
          ? `Bỏ đánh dấu hoàn thành: ${task.title}`
          : `Đánh dấu hoàn thành: ${task.title}`
      );
      checkbox.textContent = task.done ? "✓" : "";

      const titleSpan = document.createElement("span");
      titleSpan.className = "todo-title";
      titleSpan.textContent = task.title;

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "delete-btn";
      deleteBtn.setAttribute("aria-label", `Xoá công việc: ${task.title}`);
      deleteBtn.textContent = "Xoá";

      li.appendChild(checkbox);
      li.appendChild(titleSpan);
      li.appendChild(deleteBtn);
      fragment.appendChild(li);
    });

    listEl.appendChild(fragment);
    updateRemainingCount();
  }

  function addTask(title) {
    const newTask = {
      id: Date.now(),
      title: title,
      done: false,
    };
    tasks.push(newTask);
    saveTasks();
    renderTasks();
  }

  function toggleTask(id) {
    tasks = tasks.map(function (task) {
      if (task.id === id) {
        return Object.assign({}, task, { done: !task.done });
      }
      return task;
    });
    saveTasks();
    renderTasks();
  }

  function deleteTask(id) {
    tasks = tasks.filter(function (task) {
      return task.id !== id;
    });
    saveTasks();
    renderTasks();
  }

  formEl.addEventListener("submit", function (event) {
    event.preventDefault();
    const trimmed = inputEl.value.trim();

    if (!trimmed) {
      showError("Vui lòng nhập nội dung công việc trước khi thêm.");
      inputEl.focus();
      return;
    }

    clearError();
    addTask(trimmed);
    inputEl.value = "";
    inputEl.focus();
  });

  inputEl.addEventListener("input", function () {
    if (!errorEl.hidden && inputEl.value.trim()) {
      clearError();
    }
  });

  listEl.addEventListener("click", function (event) {
    const item = event.target.closest(".todo-item");
    if (!item) return;

    const id = Number(item.dataset.id);
    if (event.target.closest(".delete-btn")) {
      deleteTask(id);
      return;
    }

    toggleTask(id);
  });

  renderTasks();
})();
