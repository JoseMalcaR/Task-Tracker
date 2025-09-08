export class TaskModel {
  constructor() {
    this.tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  }

  save() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }

  getTasks() {
    return this.tasks;
  }

  addTask(description) {
    this.tasks.push({ description, completed: false });
    this.save();
  }

  toggleTask(index) {
    this.tasks[index].completed = !this.tasks[index].completed;
    this.save();
  }

  deleteTask(index) {
    this.tasks.splice(index, 1);
    this.save();
  }
}
