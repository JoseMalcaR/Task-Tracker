import { TaskModel } from "./model.js";
import { TaskView } from "./view.js";

class TaskController {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    // Render inicial
    this.view.render(this.model.getTasks());

    // Enlazar eventos
    this.view.bindAddTask(this.handleAddTask);
    this.view.bindToggleTask(this.handleToggleTask);
    this.view.bindDeleteTask(this.handleDeleteTask);
  }

  handleAddTask = (description) => {
    this.model.addTask(description);
    this.view.render(this.model.getTasks());
  };

  handleToggleTask = (index) => {
    this.model.toggleTask(index);
    this.view.render(this.model.getTasks());
  };

  handleDeleteTask = (index) => {
    this.model.deleteTask(index);
    this.view.render(this.model.getTasks());
  };
}

// Inicializar la app
const app = new TaskController(new TaskModel(), new TaskView());
