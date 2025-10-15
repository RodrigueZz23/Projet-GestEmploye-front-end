// src/app/reservation/reservation.component.ts

import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';


@Component({
  selector: 'app-reservation',
  standalone: true,
  templateUrl: './createemployees.component.html',
  styleUrls: ['./createemployees.component.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatDatepickerModule,
    MatNativeDateModule
  ]
})
export class CreateemployeesComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      position: ['', Validators.required],
      salary: ['', Validators.required]
    });
  }

  submitForm(): void {
    if (this.form.valid) {
      this.http.post('http://localhost:8080/api/employees', this.form.value).subscribe({
        next: () => {
          alert('Employé enrégistré avec succès !');
          this.form.reset();
        },
        error: (error) => {
          console.error('Erreur de soumission', error);
          alert('Une erreur est survenue lors de la soumission.');
        }
      });
    } else {
      alert('Veuillez remplir correctement tous les champs.');
    }
  }
}
