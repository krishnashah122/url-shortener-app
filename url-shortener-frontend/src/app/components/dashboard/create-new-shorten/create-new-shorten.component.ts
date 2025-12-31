import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { UrlShortenerService } from '../../../services/url-shortener';
import { TextFieldComponent } from '../../text-field/text-field.component';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-create-new-shorten',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TextFieldComponent],
  templateUrl: './create-new-shorten.html',
  styleUrl: './create-new-shorten.css'
})
export class CreateNewShortenComponent {
  @Output() close = new EventEmitter<void>();
  
  createForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private urlShortenerService: UrlShortenerService
  ) {
    this.createForm = this.fb.group({
      originalUrl: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]]
    });
  }

  createShortUrlHandler() {
    if (this.createForm.valid) {
      this.loading = true;
      this.urlShortenerService.createShortUrl(this.createForm.value).subscribe({
        next: (res: any) => {
          const shortenUrl = `${environment.frontendUrl}/s/${res.shortUrl}`;
          navigator.clipboard.writeText(shortenUrl).then(() => {
            // You might want to show a toast notification here
            console.log('Short URL copied to clipboard');
          });
          this.createForm.reset();
          this.close.emit();
        },
        error: (error) => {
          console.log('Create ShortURL Failed', error);
          // You might want to show a toast notification here
        },
        complete: () => {
          this.loading = false;
        }
      });
    }
  }

  closeModal() {
    this.close.emit();
  }
}
