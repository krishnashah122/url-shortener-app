import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface ShortUrl {
  id: string;
  originalUrl: string;
  shortUrl: string;
  clickCount: number;
  createdDate: string;
  updatedDate: string;
}

export interface CreateShortUrlRequest {
  originalUrl: string;
  customAlias?: string;
}

export interface ClickData {
  clickDate: string;
  count: number;
}

@Injectable({
  providedIn: 'root'
})
export class UrlShortenerService {
  constructor(private http: HttpClient) { }

  createShortUrl(data: CreateShortUrlRequest): Observable<any> {
    return this.http.post(`${environment.backendUrl}/api/url/shorten`, data);
  }

  getMyShortUrls(): Observable<ShortUrl[]> {
    return this.http.get(`${environment.backendUrl}/api/url/my-urls`) as Observable<ShortUrl[]>;
  }

  getTotalClicks(params: any): Observable<ClickData[]> {
    return this.http.get(`${environment.backendUrl}/api/url/total-clicks`, { params }) as Observable<ClickData[]>;
  }

  deleteShortUrl(shortUrl: string): Observable<any> {
    return this.http.delete(`${environment.backendUrl}/api/url/${shortUrl}`);
  }

  getShortUrlById(shortUrl: string, params: any): Observable<ShortUrl> {
    return this.http.get(`${environment.backendUrl}/api/url/analytics/${shortUrl}`, { params }) as Observable<ShortUrl>;
  }
}
