(() => {
  function validateTask(title, dueDate, today = new Date()) {
    const cleanTitle = typeof title === "string" ? title.trim() : "";
    if (!cleanTitle) return { ok: false, error: "Enter a task title." };
    if (cleanTitle.length > 100) return { ok: false, error: "Title must be 100 characters or fewer." };
    if (typeof dueDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
      return { ok: false, error: "Enter a valid due date." };
    }
    const parsed = new Date(`${dueDate}T00:00:00`);
    if (Number.isNaN(parsed.getTime()) ||
        parsed.getFullYear() !== Number(dueDate.slice(0, 4)) ||
        parsed.getMonth() + 1 !== Number(dueDate.slice(5, 7)) ||
        parsed.getDate() !== Number(dueDate.slice(8, 10))) {
      return { ok: false, error: "Enter a real calendar date." };
    }
    const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    if (dueDate < todayString) return { ok: false, error: "Due date cannot be in the past." };
    return { ok: true, value: { title: cleanTitle, dueDate } };
  }
  window.TaskValidation = { validateTask };
})();
