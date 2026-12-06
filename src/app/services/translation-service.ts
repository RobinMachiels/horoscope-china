import { computed, Service, signal } from '@angular/core';
import { Language, TRANSLATIONS } from '../i18n/translations';

const STORAGE_KEY = 'horoscope-china.language';

@Service()
export class TranslationService {
  private readonly _language = signal<Language>(this.loadInitialLanguage());

  readonly language = this._language.asReadonly();
  readonly ui = computed(() => TRANSLATIONS[this._language()].ui);

  setLanguage(language: Language): void {
    this._language.set(language);
    this.persistLanguage(language);
  }

  translateSign(signName: string): string {
    return TRANSLATIONS[this._language()].signs[signName] ?? signName;
  }

  translateElement(elementName: string): string {
    return TRANSLATIONS[this._language()].elements[elementName] ?? elementName;
  }

  translateTrait(trait: string): string {
    return TRANSLATIONS[this._language()].traits[trait] ?? trait;
  }

  translateTraits(traits: readonly string[]): string[] {
    const dictionary = TRANSLATIONS[this._language()].traits;
    return traits.map((trait) => dictionary[trait] ?? trait);
  }

  private loadInitialLanguage(): Language {
    if (typeof localStorage === 'undefined') {
      return 'nl';
    }

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'nl' || stored === 'en') {
        return stored;
      }
    } catch {
      // Ignore storage access errors and fall back to default language.
    }

    return 'nl';
  }

  private persistLanguage(language: Language): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors.
    }
  }
}
