import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';
import { TextFieldComponent } from '../text-field/text-field.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, TextFieldComponent],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css'
})
export class LoginPageComponent implements OnInit {
  loginForm: FormGroup;
  loader = false;
  statusMessage = '';
  statusClass = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit() {}

  loginHandler() {
    if (this.loginForm.valid) {
      this.loader = true;
      this.authService.login(this.loginForm.value).subscribe({
        next: (response: any) => {
          this.authService.setToken(JSON.parse(response).token);
          this.statusMessage = 'Login successful!';
          this.statusClass = 'text-green-600';
          this.loginForm.reset();
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          console.log(err);
          this.loader = false;
          this.statusMessage = 'Login failed! Please check your credentials.';
          this.statusClass = 'text-red-600';
        },
        complete: () => {
          this.loader = false;
        }
      });
    }
  }
}
