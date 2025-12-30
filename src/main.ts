import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { Form } from './app/form/form';
import { List } from './app/list/list';
import { Routes } from '@angular/router';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

export const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: List, title: 'list' },
  { path: 'form', component: Form, title: 'form' }
];
