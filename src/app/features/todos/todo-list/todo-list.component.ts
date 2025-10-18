import { AsyncPipe, NgFor } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TodosApiService } from '../../../services/todos.api.servece';
import { TodosService } from '../../../services/todos.service';
import { TodoCardComponent } from '../todo-card/todo-card.component';
import { ITodo } from '../todo.interface';
import { take } from 'rxjs';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [NgFor, AsyncPipe, MatDialogModule, TodoCardComponent],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoListComponent {
  readonly todosApiService = inject(TodosApiService);
  readonly todosService = inject(TodosService);
  private readonly snackBar = inject(MatSnackBar);
  readonly dialog = inject(MatDialog);
  readonly todos$ = this.todosService.todos$;

  constructor() {
    this.todosApiService.getTodos().subscribe((todo) => {
      this.todosService.setTodos(todo);
    });
  }

  public deleteTodo(id: number) {
    this.todosService.deleteTodo(id);
  }

  public createTodo(todo: ITodo) {
    this.todosService.todos$.pipe(take(1)).subscribe((exsistingTodo) => {
      if (exsistingTodo !== undefined) {
        this.snackBar.open('Такая задача уже существует', 'ok', {
          duration: 3000,
        });
      } else {
        this.todosService.createTodo({
          userId: new Date().getTime(),
          id: todo.id,
          title: todo.title,
          completed: todo.completed,
        });
      }
    });
  }

  public editTodo(formDialogValue: ITodo) {
    this.todosService.editTodo(formDialogValue);
  }
}
