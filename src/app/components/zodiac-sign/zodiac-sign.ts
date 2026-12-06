import { NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { TranslationService } from '../../services/translation-service';

@Component({
  imports: [NgOptimizedImage],
  selector: 'app-zodiac-sign',
  styleUrl: './zodiac-sign.css',
  templateUrl: './zodiac-sign.html',
})
export class ZodiacSign {
  private readonly i18n = inject(TranslationService);

  readonly label = input.required<string>();
  readonly title = input.required<string>();
  readonly traits = input.required<string[]>();
  readonly image = input.required<string>();
  readonly imageAlt = input.required<string>();

  protected readonly traitsAriaLabel = computed(
    () => `${this.label()} ${this.i18n.ui().traitsAriaSuffix}`,
  );

  trait = computed(() => {
    if (this.traits().length === 0) {
      return '';
    }

    const random = Math.floor(Math.random() * 100) % this.traits().length;
    return this.traits()[random];
  });
}
