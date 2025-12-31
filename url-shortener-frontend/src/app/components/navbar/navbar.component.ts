import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent implements OnInit {
  navbarOpen = false;
  token: string | null = null;

  constructor(
    private authService: AuthService,
    public router: Router
  ) {}

  ngOnInit() {
    this.authService.token$.subscribe(token => {
      this.token = token;
    });
  }

  onLogOutHandler() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  toggleNavbar() {
    this.navbarOpen = !this.navbarOpen;
  }
}
