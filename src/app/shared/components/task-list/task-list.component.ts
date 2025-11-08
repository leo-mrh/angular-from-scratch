import { Component, output, input} from '@angular/core';
import { ITask } from '../../../core/interfaces/index';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.component.html',
})
export class TaskListComponent {
  //Define variables to hold the task and the list of tasks 
  outputTaskId = output<number>();
  tasks = input<ITask[]>();

  //Define a method to delete a task from the list 
  deleteTask(id: number) {
    this.outputTaskId.emit(id);
  }
 }
