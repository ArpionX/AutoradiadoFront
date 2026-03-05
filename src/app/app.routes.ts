import { Routes } from '@angular/router';
import { DashboardComponent } from './Components/dashboard.component/dashboard.component';
import { LoginComponent } from './Components/login.component/login.component';
import { RegisterComponent } from './Components/register.component/register.component';

export const routes: Routes = [
  {
    path:'',
    component: LoginComponent,
    title:'Login'
  },
  {
    path:'dashboard',
    component: DashboardComponent,
    title: 'dashboard'
  },
  {
    path:'registrar',
    component: RegisterComponent,
    title: 'registro'
  }
];
