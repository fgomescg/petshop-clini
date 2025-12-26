
import { Injectable, signal, effect } from '@angular/core';
import { en } from '../i18n/en';
import { ptBR } from '../i18n/pt-BR';

export type Language = 'en' | 'pt-BR';

@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  private translations: { [key: string]: any } = {
    en,
    'pt-BR': ptBR,
  };

  language = signal<Language>((localStorage.getItem('petshop_lang') as Language) || 'en');

  constructor() {
    effect(() => {
      localStorage.setItem('petshop_lang', this.language());
    });
  }

  setLanguage(lang: Language): void {
    this.language.set(lang);
  }

  translate(key: string): string {
    const lang = this.language();
    const keys = key.split('.');
    let result = this.translations[lang];

    for (const k of keys) {
      result = result?.[k];
      if (result === undefined) {
        return key; // Return key if translation not found
      }
    }
    return result;
  }
}
