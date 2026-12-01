// ঠিক code (বদলাবে না)
class TaskList {
  #tasks = [];

  add(title) {
    this.#tasks.push(title);
    return this.#tasks.length;
  }

  remove(title) {
    this.#tasks = this.#tasks.filter((t) => t !== title);
  }

  count() {
    return this.#tasks.length;
  }
}

module.exports = { TaskList };
