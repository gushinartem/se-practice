(() => {
  function addTask(title, dueDate, tasks, save, today = new Date()) {
    const checked = window.TaskValidation.validateTask(title, dueDate, today);
    if (!checked.ok) return checked;
    const nextTasks = [...tasks, checked.value];
    try {
      save(nextTasks);
      return { ok: true, task: checked.value, tasks: nextTasks };
    } catch {
      return { ok: false, error: "Could not save the task. Please try again." };
    }
  }
  window.TaskLogic = { addTask };
})();
