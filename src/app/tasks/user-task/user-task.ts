import { Component, Input } from '@angular/core';
import { Task } from './user-task.model';

@Component({
  selector: 'app-user-task',
  standalone: true,
  imports: [],
  templateUrl: './user-task.html',
  styleUrl: './user-task.css',
})
export class UserTaskComponent {
  @Input({ required: true }) task!: Task;
}
