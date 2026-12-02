import { Service, signal } from '@angular/core';
import { Zodiac, ZodiacElement, ZodiacSign } from '../../models/zodiac';

@Service()
export class ZodiacStore {
    inputDate = signal(Date());

    zodiacSigns:ZodiacSign[] = [
        {
            name: 'Rat',
            traits: ['quick-witted', 'kind']
        }
        //add other chinese zodiacs
    ]

    zodiacElements:ZodiacElement[] = [
        {
            name: 'Fire',
            traits: ['','']
        }
        //add other elements
    ]

    myZodiac = signal<Zodiac>({
        sign:{name:'', traits:[]},
        element:{name:'', traits:[]}
    });

    
}
