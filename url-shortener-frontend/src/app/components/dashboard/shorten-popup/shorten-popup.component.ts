import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CreateNewShortenComponent } from '../create-new-shorten/create-new-shorten.component';

@Component({
  selector: 'app-shorten-popup',
  standalone: true,
  imports: [CommonModule, CreateNewShortenComponent],
  templateUrl: './shorten-popup.html',
  styleUrl: './shorten-popup.css'
})
export class ShortenPopupComponent {
  @Input() open = false;
  @Output() close = new EventEmitter<void>();

  handleClose() {
    this.close.emit();
  }
}
