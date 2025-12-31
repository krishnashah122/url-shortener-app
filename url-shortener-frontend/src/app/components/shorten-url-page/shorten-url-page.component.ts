import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-shorten-url-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shorten-url-page.html',
  styleUrl: './shorten-url-page.css'
})
export class ShortenUrlPageComponent implements OnInit {
  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const url = params['url'];
      if (url) {
        window.location.href = environment.backendUrl + `/${url}`;
      }
    });
  }
}
