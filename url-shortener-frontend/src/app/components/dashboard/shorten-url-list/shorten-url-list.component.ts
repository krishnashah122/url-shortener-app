import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShortUrl } from '../../../services/url-shortener';
import { ShortenItemComponent } from '../shorten-item/shorten-item.component';

@Component({
  selector: 'app-shorten-url-list',
  standalone: true,
  imports: [CommonModule, ShortenItemComponent],
  templateUrl: './shorten-url-list.html',
  styleUrl: './shorten-url-list.css'
})
export class ShortenUrlListComponent {
  @Input() data: ShortUrl[] = [];

  trackByFn(index: number, item: ShortUrl): string {
    return item.id;
  }
}
