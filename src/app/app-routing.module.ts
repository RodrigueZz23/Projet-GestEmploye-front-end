// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateemployeesComponent } from './createemployees/createemployees.component';
import { ListemployeesComponent } from './listemployees/listemployees.component';
import { EditemployeesComponent } from './editemployees/editemployees.component';


const routes: Routes = [

  { path: 'createemployees', component: CreateemployeesComponent},
  { path: 'listemployees', component: ListemployeesComponent},
  { path: 'editemployees/:id', component: EditemployeesComponent },
  { path: '', redirectTo: '/listemployees', pathMatch: 'full' }


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
