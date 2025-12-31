import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth';
import { UrlShortenerService, ShortUrl, ClickData } from '../../../services/url-shortener';
import { ShortenPopupComponent } from '../shorten-popup/shorten-popup.component';
import { ShortenUrlListComponent } from '../shorten-url-list/shorten-url-list.component';
import { LoaderComponent } from '../../loader/loader.component';
import { GraphComponent } from '../graph/graph.component';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [CommonModule, GraphComponent, ShortenPopupComponent, ShortenUrlListComponent, LoaderComponent],
  templateUrl: './dashboard-layout.html',
  styleUrl: './dashboard-layout.css'
})
export class DashboardLayoutComponent implements OnInit {
  myShortenUrls: ShortUrl[] = [];
  totalClicks: ClickData[] = [];
  isLoading = false;
  shortenPopUp = false;

  constructor(
    private authService: AuthService,
    private urlShortenerService: UrlShortenerService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    const token = this.authService.getToken();
    if (!token) {
      this.router.navigate(['/login']);
      return;
    }

    this.isLoading = true;
    
    this.urlShortenerService.getMyShortUrls().subscribe({
      next: (urls: ShortUrl[]) => {
        this.myShortenUrls = urls;
      },
      error: () => {
        this.router.navigate(['/error']);
      }
    });

    const startDate = '2024-12-01';
    const endDate = '2025-12-31';
    this.urlShortenerService.getTotalClicks({ startDate, endDate }).subscribe({
      next: (clicks: ClickData[]) => {
        this.totalClicks = clicks;
      },
      error: () => {
        this.router.navigate(['/error']);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  openShortenPopup() {
    this.shortenPopUp = true;
  }

  closeShortenPopup() {
    this.shortenPopUp = false;
    this.loadData(); // Refresh data after creating new URL
  }
}
