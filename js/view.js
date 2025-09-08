export class TaskView {
  constructor() {
    this.taskInput = document.getElementById("taskInput");
    this.addTaskBtn = document.getElementById("addTaskBtn");
    this.taskList = document.getElementById("taskList");
  }

  bindAddTask(handler) {
    this.addTaskBtn.addEventListener("click", () => {
      if (this.taskInput.value.trim()) {
        handler(this.taskInput.value);
        this.taskInput.value = "";
      }
    });

    this.taskInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && this.taskInput.value.trim()) {
        handler(this.taskInput.value);
        this.taskInput.value = "";
      }
    });
  }

  bindToggleTask(handler) {
    this.taskList.addEventListener("click", (e) => {
      if (e.target.classList.contains("toggle")) {
        handler(e.target.dataset.index);
      }
    });
  }

  bindDeleteTask(handler) {
    this.taskList.addEventListener("click", (e) => {
      if (e.target.classList.contains("delete")) {
        handler(e.target.dataset.index);
      }
    });
  }

  render(tasks) {
    this.taskList.innerHTML = "";

    const sortedTasks = tasks.sort((a, b) => a.completed - b.completed);

    sortedTasks.forEach((task, index) => {
      const li = document.createElement("li");

      const span = document.createElement("span");
      span.textContent = task.description;
      if (task.completed) span.classList.add("completed");

      const toggleBtn = document.createElement("button");
      toggleBtn.textContent = task.completed ? "Desmarcar" : "Completar";
      toggleBtn.classList.add("toggle");
      toggleBtn.dataset.index = index;

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Eliminar";
      deleteBtn.classList.add("delete");
      deleteBtn.dataset.index = index;

      li.appendChild(span);
      li.appendChild(toggleBtn);
      li.appendChild(deleteBtn);

      this.taskList.appendChild(li);
    });
  }
}
