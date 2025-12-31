import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-error-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './error-page.html',
  styleUrl: './error-page.css'
})
export class ErrorPageComponent {
  @Input() message: string = 'An unexpected error has occurred';

  constructor(private router: Router) {}

  goHome() {
    this.router.navigate(['/']);
  }
}
