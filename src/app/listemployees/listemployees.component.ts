import { Component, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-listemployees',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './listemployees.component.html',
  styleUrls: ['./listemployees.component.css']
})
export class ListemployeesComponent implements OnInit {
  employee: any[] = [];
  displayedColumns: string[] = [
    'id',
    'email',
    'firstname',
    'lastname',
    'position',
    'salary',
    'actions'
  ];
  //Api
  private apiUrl = 'http://localhost:8080/api/employees';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.getEmployees();
  }

  // Get all employees
  getEmployees(): void {
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (data) => (this.employee = data),
      error: (err) => console.error('Erreur lors de la récupération', err)
    });
  }

  // Delete an employee
  deleteEmployees(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cet employé ?')) {
      this.http.delete(`${this.apiUrl}/${id}`).subscribe({
        next: () => {
          this.employee = this.employee.filter((r) => r.id !== id);
          console.log('Employé supprimé avec succès');
        },
        error: (err) => console.error('Erreur lors de la suppression', err)
      });
    }
  }

  // Edit an employee - Navigate to edit page
  editEmployee(id: number): void {
    this.router.navigate(['/editemployees', id]);
  }
}
