import { Routes } from '@angular/router';
import { ListemployeesComponent } from './listemployees/listemployees.component';
import { CreateemployeesComponent } from './createemployees/createemployees.component';
import { EditemployeesComponent } from './editemployees/editemployees.component'; // Add this import

export const routes: Routes = [
  { path: 'createemployees', component: CreateemployeesComponent },
  { path: 'listemployees', component: ListemployeesComponent },
  { path: 'editemployees/:id', component: EditemployeesComponent }, // Add this route
  { path: '', redirectTo: '/listemployees', pathMatch: 'full' }, // Optional: default route
  { path: '**', redirectTo: '/listemployees' } // Optional: catch all unknown routes
];
