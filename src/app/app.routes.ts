import { Routes, RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';

import { List } from './list/list';
import { Form } from './form/form';
import { Details } from './details/details';
import { Edit } from './edit/edit';

export const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },

  { path: 'list', component: List, title: 'Contact List' },

  { path: 'form', component: Form, title: 'Add Contact' },

  
  { path: 'details/:id', component: Details, title: 'Contact Details' },

 
  { path: 'edit/:id', component: Edit, title: 'Edit Contact' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
