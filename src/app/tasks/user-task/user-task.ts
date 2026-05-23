import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from './user-task.model';
import { Card } from "../../shared/card/card";
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-user-task',
  standalone: true,
  imports: [Card, DatePipe],
  templateUrl: './user-task.html',
  styleUrl: './user-task.css',
})
export class UserTaskComponent {
  @Input({ required: true }) task!: Task;
  @Output() removeTask = new EventEmitter<string>();

  onCompletedTask() {
    this.removeTask.emit(this.task.id);
  }
}
