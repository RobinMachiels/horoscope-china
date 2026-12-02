import { Service, signal } from '@angular/core';
import { Zodiac, ZodiacElement, ZodiacSign } from '../../models/zodiac';

@Service()
export class ZodiacStore {
    inputDate = signal(Date());

    zodiacSigns: ZodiacSign[] = [
        {
            name: 'Rat',
            traits: ['quick-witted', 'resourceful', 'versatile', 'kind']
        },
        {
            name: 'Ox',
            traits: ['diligent', 'dependable', 'strong', 'determined']
        },
        {
            name: 'Tiger',
            traits: ['brave', 'confident', 'competitive', 'unpredictable']
        },
        {
            name: 'Rabbit',
            traits: ['quiet', 'elegant', 'kind', 'responsible']
        },
        {
            name: 'Dragon',
            traits: ['confident', 'intelligent', 'enthusiastic', 'ambitious']
        },
        {
            name: 'Snake',
            traits: ['enigmatic', 'intelligent', 'wise', 'intuitive']
        },
        {
            name: 'Horse',
            traits: ['animated', 'active', 'energetic', 'independent']
        },
        {
            name: 'Goat',
            traits: ['calm', 'gentle', 'sympathetic', 'creative']
        },
        {
            name: 'Monkey',
            traits: ['sharp', 'smart', 'curious', 'mischievous']
        },
        {
            name: 'Rooster',
            traits: ['observant', 'hardworking', 'courageous', 'practical']
        },
        {
            name: 'Dog',
            traits: ['lovely', 'honest', 'prudent', 'loyal']
        },
        {
            name: 'Pig',
            traits: ['compassionate', 'generous', 'diligent', 'optimistic']
        }
    ];

    zodiacElements: ZodiacElement[] = [
        {
            name: 'Wood',
            traits: ['creative', 'cooperative', 'generous', 'idealistic']
        },
        {
            name: 'Fire',
            traits: ['passionate', 'dynamic', 'energetic', 'adventurous']
        },
        {
            name: 'Earth',
            traits: ['stable', 'practical', 'reliable', 'patient']
        },
        {
            name: 'Metal',
            traits: ['determined', 'ambitious', 'resilient', 'independent']
        },
        {
            name: 'Water',
            traits: ['intuitive', 'adaptable', 'empathetic', 'diplomatic']
        }
    ];

    myZodiac = signal<Zodiac>({
        sign:{name:'', traits:[]},
        element:{name:'', traits:[]}
    });

    
}
