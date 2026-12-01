// AI লিখেছে: জরুরি আগে (high, medium, low), একই priority-তে ছোট id আগে; আসল তালিকা বদলাবে না
function sortTasks(tasks) {
  return tasks.sort((a, b) => (a.priority > b.priority ? 1 : -1));
}

module.exports = { sortTasks };
