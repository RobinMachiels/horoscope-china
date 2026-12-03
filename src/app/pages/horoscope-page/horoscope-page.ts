import { Component, inject } from '@angular/core';
import { ZodiacSign } from '../../components/zodiac-sign/zodiac-sign';
import { ZodiacStore } from '../../services/zodiac-store';

@Component({
  imports: [ZodiacSign],
  selector: 'app-horoscope-page',
  styleUrl: './horoscope-page.css',
  templateUrl: './horoscope-page.html',
})
export class HoroscopePage {
  protected readonly store = inject(ZodiacStore);
  protected readonly birthDate = this.store.inputDate;
  protected readonly zodiac = this.store.myZodiac;

  protected onDateInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.store.setBirthDate(target.value);
  }
}
