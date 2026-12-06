import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslationService } from '../../services/translation-service';
import { ZodiacStore } from '../../services/zodiac-store';
import { HoroscopePage } from './horoscope-page';

describe('HoroscopePage', () => {
  let component: HoroscopePage;
  let fixture: ComponentFixture<HoroscopePage>;
  let zodiacStore: ZodiacStore;
  let translationService: TranslationService;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [HoroscopePage],
    }).compileComponents();

    zodiacStore = TestBed.inject(ZodiacStore);
    translationService = TestBed.inject(TranslationService);
    zodiacStore.setBirthDate('2024-02-10');

    fixture = TestBed.createComponent(HoroscopePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display Dutch zodiac sign, element, and labels by default', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const titles = Array.from(compiled.querySelectorAll('.panel-title')).map((el) =>
      el.textContent?.trim(),
    );

    expect(translationService.language()).toBe('nl');
    expect(compiled.querySelector('.date-label')?.textContent?.trim()).toBe('Geboortedatum');
    expect(titles).toEqual(['Draak', 'Hout']);
  });

  it('should switch to English when clicking the EN toggle in the card footer', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>('.card-footer .language-button'),
    );
    const enButton = buttons.find((btn) => btn.textContent?.trim() === 'EN');
    expect(enButton).toBeTruthy();

    enButton!.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const titles = Array.from(compiled.querySelectorAll('.panel-title')).map((el) =>
      el.textContent?.trim(),
    );
    expect(translationService.language()).toBe('en');
    expect(compiled.querySelector('.date-label')?.textContent?.trim()).toBe('Birth date');
    expect(titles).toEqual(['Dragon', 'Wood']);
    expect(enButton!.getAttribute('aria-pressed')).toBe('true');
  });
});
