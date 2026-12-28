import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="todo-container">
      <h2>Mis Tareas</h2>
      <div class="user-info">
        <span>Usuario: {{ username }}</span>
        <button (click)="logout()" class="btn-logout">Cerrar sesión</button>
      </div>
      <div class="add-task">
        <input [(ngModel)]="newTaskTitle" placeholder="Nueva tarea...">
        <button (click)="addTask()">Añadir</button>
      </div>
      <ul>
        <li *ngFor="let task of tasks">
          {{ task.title }}
          <button (click)="deleteTask(task.id)">Eliminar</button>
        </li>
      </ul>
      <p *ngIf="error" style="color:#dc3545; font-size:0.9rem;">{{ error }}</p>
    </div>
  `
})
export class TodoComponent {
  tasks: any[] = [];
  newTaskTitle = '';
  username = '';
  error = '';

  constructor(private api: ApiService, private router: Router) {
    const token = localStorage.getItem('token');
    if (!token) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadProfile();
    this.loadTasks();
  }

  loadProfile() {
    this.api.getMe().subscribe({
      next: (res: any) => this.username = res.username,
      error: () => this.router.navigate(['/login'])
    });
  }

  loadTasks() {
    this.api.getTasks().subscribe(data => this.tasks = data);
  }

  addTask() {
    if (!this.newTaskTitle) return;
    this.api.createTask(this.newTaskTitle).subscribe(() => {
      this.newTaskTitle = '';
      this.loadTasks();
    });
  }

  deleteTask(id: number) {
    this.api.deleteTask(id).subscribe(() => this.loadTasks());
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
