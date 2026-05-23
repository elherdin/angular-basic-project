import { Component, Input } from '@angular/core';
import { UserTaskComponent } from './user-task/user-task';
import { NewTask } from "./new-task/new-task";
import type { NewTaskModel } from './user-task/user-task.model';
import { TaskService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  imports: [UserTaskComponent, NewTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class TasksComponent {
  @Input({ required: true }) singleId!: string;
  @Input({ required: true }) name!: string;
  isAddingTask = false;

  constructor(private taskService: TaskService) {
  }

  get selectedUserTasks() {
    return this.taskService.getUserTasks(this.singleId);
  }

  onRemoveTask(id: string) {
    this.taskService.removeTask(id);
  }

  onAddTask() {
    this.isAddingTask = true;
  }

  onClosedTask() {
    this.isAddingTask = false;
  }
}
