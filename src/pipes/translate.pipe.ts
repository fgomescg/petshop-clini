
import { Pipe, PipeTransform, inject } from '@angular/core';
import { TranslationService } from '../services/translation.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { signal } from '@angular/core';

@Pipe({
  name: 'translate',
  standalone: true,
  pure: false, // Required to update when language changes
})
export class TranslatePipe implements PipeTransform {
  private translationService = inject(TranslationService);
  private currentLanguage = this.translationService.language;

  transform(key: string): string {
    // By reading the signal here, the pipe will re-evaluate when the language changes
    this.currentLanguage(); 
    return this.translationService.translate(key);
  }
}
