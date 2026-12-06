import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { signal, computed } from '@angular/core';

@Component({
  imports: [NgOptimizedImage],
  selector: 'app-zodiac-sign',
  styleUrl: './zodiac-sign.css',
  templateUrl: './zodiac-sign.html',
})
export class ZodiacSign {
  readonly label = input.required<string>();
  readonly title = input.required<string>();
  readonly traits = input.required<string[]>();
  readonly image = input.required<string>();
  readonly imageAlt = input.required<string>();
  
  trait = computed(() => {
    if(this.traits().length === 0){
      return '';
    }

    const random = Math.floor(Math.random() * 100) % this.traits().length;
    return this.traits()[random];
  });
}
