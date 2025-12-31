import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseURL = environment.backendUrl;

  constructor(private http: HttpClient) { }

  get(url: string) {
    return this.http.get(`${this.baseURL}${url}`);
  }

  post(url: string, data: any) {
    return this.http.post(`${this.baseURL}${url}`, data);
  }

  put(url: string, data: any) {
    return this.http.put(`${this.baseURL}${url}`, data);
  }

  delete(url: string) {
    return this.http.delete(`${this.baseURL}${url}`);
  }
}
