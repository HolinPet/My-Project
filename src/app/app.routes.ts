import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { SimpleLayoutComponent } from './layouts/simple-layout/simple-layout.component';
import { AboutCompanyComponent } from './features/header/header-top/about-company/about-company.component';
import { UsersListComponent } from './features/users/user-list/users-list.component';
import { TodoListComponent } from './features/todos/todo-list/todo-list.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    pathMatch: 'full',
  },
  {
    path: '',
    component: SimpleLayoutComponent,
    children: [
      {
        path: 'users',
        component: UsersListComponent,
      },
      {
        path: 'todos',
        component: TodoListComponent,
      },
      {
        path: 'about',
        component: AboutCompanyComponent,
      },
    ],
  },
];
