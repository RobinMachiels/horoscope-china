import { Component, computed, inject } from '@angular/core';
import { ZodiacSign } from '../../components/zodiac-sign/zodiac-sign';
import { Language } from '../../i18n/translations';
import { TranslationService } from '../../services/translation-service';
import { ZodiacStore } from '../../services/zodiac-store';

@Component({
  imports: [ZodiacSign],
  selector: 'app-horoscope-page',
  styleUrl: './horoscope-page.css',
  templateUrl: './horoscope-page.html',
})
export class HoroscopePage {
  protected readonly store = inject(ZodiacStore);
  protected readonly i18n = inject(TranslationService);

  protected readonly birthDate = this.store.inputDate;
  protected readonly language = this.i18n.language;
  protected readonly ui = this.i18n.ui;

  protected readonly zodiac = computed(() => {
    const current = this.store.myZodiac();
    if (!current) {
      return null;
    }

    return {
      chineseYear: current.chineseYear,
      sign: {
        ...current.sign,
        name: this.i18n.translateSign(current.sign.name),
        traits: this.i18n.translateTraits(current.sign.traits),
      },
      element: {
        ...current.element,
        name: this.i18n.translateElement(current.element.name),
        traits: this.i18n.translateTraits(current.element.traits),
      },
    };
  });

  protected onDateInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.store.setBirthDate(target.value);
  }

  protected setLanguage(language: Language): void {
    this.i18n.setLanguage(language);
  }
}
