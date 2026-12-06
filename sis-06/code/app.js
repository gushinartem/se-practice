(() => {
  const form = document.querySelector("#task-form");
  const list = document.querySelector("#task-list");
  const message = document.querySelector("#message");
  const storageKey = "duedate-task-list";
  let tasks = [];

  try {
    const stored = localStorage.getItem(storageKey);
    if (stored) tasks = JSON.parse(stored);
    if (!Array.isArray(tasks) || tasks.some((task) =>
      !task || typeof task.title !== "string" || typeof task.dueDate !== "string")) {
      throw new Error("Saved task data has an invalid shape.");
    }
  } catch {
    tasks = [];
    message.textContent = "Saved tasks could not be loaded; new tasks may still be added for this session.";
    message.dataset.kind = "error";
  }

  form.addEventListener("invalid", (event) => {
    message.textContent = event.target.name === "dueDate" ? "Enter a due date." : "Enter a task title.";
    message.dataset.kind = "error";
  }, true);

  function render() {
    list.replaceChildren();
    for (const task of tasks) {
      const item = document.createElement("li");
      item.textContent = `${task.title} — due ${task.dueDate}`;
      list.append(item);
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const result = window.TaskLogic.addTask(
      formData.get("title"), formData.get("dueDate"), tasks,
      (nextTasks) => localStorage.setItem(storageKey, JSON.stringify(nextTasks))
    );
    message.textContent = result.ok ? `Added “${result.task.title}”.` : result.error;
    message.dataset.kind = result.ok ? "success" : "error";
    if (result.ok) {
      tasks = result.tasks;
      render();
      form.reset();
    }
  });
  render();
})();
