import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'Mini-Task Manager';

  // 2. Arreglo de 3 tareas iniciales en el código
  tasks: Task[] = [
    { id: 1, title: 'Aprender arquitectura de Angular', completed: false },
    { id: 2, title: 'Crear componentes standalone (independientes)', completed: true },
    { id: 3, title: 'Presentar la demostración a la clase', completed: false },
  ];

  // 4. Propiedad vinculada al campo de texto (Two-Way Data Binding)
  newTaskTitle: string = '';

  // Método para agregar una nueva tarea a la lista
  addTask() {
    if (this.newTaskTitle.trim()) {
      this.tasks.push({
        id: Date.now(),
        title: this.newTaskTitle.trim(),
        completed: false,
      });
      this.newTaskTitle = ''; // Limpia el campo de texto después de agregar
    }
  }

  // Método para alternar el estado de completado de una tarea
  toggleTask(task: Task) {
    task.completed = !task.completed;
  }

  // Método para eliminar una tarea (dinamismo extra)
  deleteTask(id: number) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
  }
}
