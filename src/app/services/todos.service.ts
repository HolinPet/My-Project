import { inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ITodo } from '../features/todos/todo.interface';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';

@Injectable({ providedIn: 'root' })
export class TodosService {
  private todosSubject$ = new BehaviorSubject<ITodo[]>([]);
  readonly todos$ = this.todosSubject$.asObservable();
  private readonly snackBar = inject(MatSnackBar);
  readonly dialog = inject(MatDialog);

  setTodos(todos: ITodo[]) {
    this.todosSubject$.next(todos);
  }

  editTodo(editedTodo: ITodo) {
    this.todosSubject$.next(
      this.todosSubject$.value.map((todo) => {
        return todo.id === editedTodo.id ? editedTodo : todo;
      })
    );
  }

  createTodo(todo: ITodo) {
    this.todosSubject$.next([...this.todosSubject$.value, todo]);
  }

  deleteTodo(id: number) {
    this.todosSubject$.next(
      this.todosSubject$.value.filter((item) => item.id !== id)
    );
  }
}
