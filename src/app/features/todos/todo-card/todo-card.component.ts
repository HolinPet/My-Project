import { Component, Input, Output } from '@angular/core';
import { CustomUpperCasePipe } from '../../../shared/pipes/upper-case.pipe';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { ShadowDirective } from '../../../shared/directives/shadow-card.directive';
import { MatMenuModule } from '@angular/material/menu';
import { ITodo } from '../todo.interface';

@Component({
  selector: 'app-todo-card',
  standalone: true,
  imports: [
    CustomUpperCasePipe,
    MatIconModule,
    MatChipsModule,
    MatIcon,
    MatMenuModule,
    ShadowDirective,
  ],
  templateUrl: './todo-card.component.html',
  styleUrl: './todo-card.component.scss',
})
export class TodoCardComponent {
  @Input() 
  public todo!: ITodo;
}

