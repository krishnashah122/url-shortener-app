import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ShortUrl, ClickData } from '../../../services/url-shortener';
import { UrlShortenerService } from '../../../services/url-shortener';
import { LoaderComponent } from '../../loader/loader.component';
import { environment } from '../../../../environments/environment';
import { GraphComponent } from '../graph/graph.component';

@Component({
  selector: 'app-shorten-item',
  standalone: true,
  imports: [CommonModule, GraphComponent, LoaderComponent],
  templateUrl: './shorten-item.html',
  styleUrl: './shorten-item.css'
})
export class ShortenItemComponent implements OnInit {
  @Input() shortUrl!: ShortUrl;
  
  isCopied = false;
  analyticToggle = false;
  loader = false;
  analyticsData: ClickData[] = [];
  
  subDomain = environment.frontendUrl.replace(/^https?:\/\//, '');
  environment = environment;

  constructor(
    private urlShortenerService: UrlShortenerService,
    private router: Router
  ) {}

  ngOnInit() {}

  refreshPage() {
    window.location.reload();
  }

  analyticsHandler(shortUrl: string) {
    if (!this.analyticToggle) {
      this.fetchAnalytics(shortUrl);
    }
    this.analyticToggle = !this.analyticToggle;
  }

  fetchAnalytics(shortUrl: string) {
    this.loader = true;
    this.urlShortenerService.getShortUrlById(shortUrl, { startDate: '2024-12-01T00:00:00', endDate: '2025-12-31T23:59:59' }).subscribe({
      next: (data: any) => {
        console.log(data);

        this.analyticsData = data.sort((a: ClickData, b: ClickData) => a.clickDate.localeCompare(b.clickDate));
      },
      error: (error) => {
        this.router.navigate(['/error']);
        console.log(error);
      },
      complete: () => {
        this.loader = false;
      }
    });
  }

  copyToClipboard() {
    const url = `${environment.frontendUrl}/s/${this.shortUrl.shortUrl}`;
    navigator.clipboard.writeText(url).then(() => {
      this.isCopied = true;
      setTimeout(() => {
        this.isCopied = false;
      }, 2000);
    });
  }

  deleteHandler(shortUrl: string) {
    if (confirm('Are you sure you want to delete this short URL?')) {
      this.loader = true;
      this.urlShortenerService.deleteShortUrl(shortUrl).subscribe({
        next: () => {
          alert('Short URL deleted successfully');
          console.log('Short URL deleted successfully');
        },
        error: (error) => {
          console.error('Error deleting short URL:', error);
          this.router.navigate(['/error']);
        },
        complete: () => {
          this.loader = false;
          window.location.reload();
        }
      });
    }
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit'
    });
  }
}
