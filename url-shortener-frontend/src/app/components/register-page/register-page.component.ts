import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';
import { TextFieldComponent } from '../text-field/text-field.component';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, TextFieldComponent],
  templateUrl: './register-page.html',
  styleUrl: './register-page.css'
})
export class RegisterPageComponent implements OnInit {
  registerForm: FormGroup;
  loader = false;
  statusMessage = '';
  statusClass = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit() {}

  registerHandler() {
    if (this.registerForm.valid) {
      this.loader = true;
      this.authService.register(this.registerForm.value).subscribe({
        next: (response: any) => {
          this.registerForm.reset();
          this.statusMessage = 'Registration successful! Redirecting to login...';
          this.statusClass = 'text-green-600';
          this.loader = false;
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.log(err);
          this.loader = false;
          this.statusMessage = err.error;
          this.statusClass = 'text-red-600';
        }
      });
    }
  }
}
