import { TestBed } from '@angular/core/testing';
import { TranslationService } from './translation-service';
import { ZodiacStore } from './zodiac-store';

describe('TranslationService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should default to Dutch (nl)', () => {
    const service = TestBed.inject(TranslationService);
    expect(service.language()).toBe('nl');
    expect(service.ui().birthDateLabel).toBe('Geboortedatum');
  });

  it('should persist language selection to localStorage and restore it', () => {
    const service = TestBed.inject(TranslationService);
    service.setLanguage('en');

    expect(service.language()).toBe('en');
    expect(localStorage.getItem('horoscope-china.language')).toBe('en');

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const restoredService = TestBed.inject(TranslationService);
    expect(restoredService.language()).toBe('en');
    expect(restoredService.ui().birthDateLabel).toBe('Birth date');
  });

  it('should have translations for every zodiac sign, element, and trait in ZodiacStore', () => {
    const service = TestBed.inject(TranslationService);
    const zodiacStore = TestBed.inject(ZodiacStore);

    service.setLanguage('nl');
    expect(service.translateSign('Dragon')).toBe('Draak');
    expect(service.translateElement('Wood')).toBe('Hout');
    expect(service.translateTrait('quick-witted')).toBe('gevat');

    for (const lang of ['nl', 'en'] as const) {
      service.setLanguage(lang);

      for (const sign of zodiacStore.zodiacSigns) {
        const translatedSign = service.translateSign(sign.name);
        expect(translatedSign).toBeTruthy();
        if (lang === 'nl' && sign.name !== 'Rat') {
          expect(translatedSign).not.toBe(sign.name);
        }
        for (const trait of sign.traits) {
          expect(service.translateTrait(trait)).toBeTruthy();
        }
      }

      for (const element of zodiacStore.zodiacElements) {
        const translatedElement = service.translateElement(element.name);
        expect(translatedElement).toBeTruthy();
        if (lang === 'nl' && element.name !== 'Water') {
          expect(translatedElement).not.toBe(element.name);
        }
        for (const trait of element.traits) {
          expect(service.translateTrait(trait)).toBeTruthy();
        }
      }
    }
  });
});
