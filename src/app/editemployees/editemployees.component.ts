import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-editemployees',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './editemployees.component.html',
  styleUrls: ['./editemployees.component.css']
})
export class EditemployeesComponent implements OnInit {
  employeeForm: FormGroup;
  employeeId: number;

  private apiUrl = 'http://localhost:8080/api/employees';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {
    this.employeeForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      position: ['', Validators.required],
      salary: ['', [Validators.required, Validators.min(0)]]
    });

    this.employeeId = 0;
  }

  ngOnInit(): void {
    this.employeeId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadEmployeeData();
  }

  loadEmployeeData(): void {
    this.http.get<any>(`${this.apiUrl}/${this.employeeId}`).subscribe({
      next: (data) => {
        this.employeeForm.patchValue({
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          position: data.position,
          salary: data.salary
        });
      },
      error: (err) => {
        console.error('Erreur lors du chargement des données', err);
        alert('Erreur lors du chargement des données de l\'employé');
      }
    });
  }

  onSubmit(): void {
    if (this.employeeForm.valid) {
      this.http.put(`${this.apiUrl}/${this.employeeId}`, this.employeeForm.value)
        .subscribe({
          next: () => {
            console.log('Employé modifié avec succès');
            this.router.navigate(['/listemployees']);
          },
          error: (err) => {
            console.error('Erreur lors de la modification', err);
            alert('Erreur lors de la modification de l\'employé');
          }
        });
    }
  }

  onCancel(): void {
    this.router.navigate(['/listemployees']);
  }
}
