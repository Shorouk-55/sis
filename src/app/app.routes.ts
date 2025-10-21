import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Notfound } from './components/notfound/notfound';
import { Signup } from './components/signup/signup';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login, title: 'login page' },
    { path: 'signup', component: Signup, title: 'signup page' },
    { path: '**', component: Notfound, title: 'notfound' },

];
