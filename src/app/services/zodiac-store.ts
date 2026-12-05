import { computed, Service, signal } from '@angular/core';
import { Zodiac, ZodiacElement, ZodiacSign } from '../../models/zodiac';

@Service()
export class ZodiacStore {
    readonly inputDate = signal<string>(this.formatIsoDate(new Date()));

    readonly zodiacSigns: ZodiacSign[] = [
        {
            name: 'Rat',
            traits: ['quick-witted', 'resourceful', 'versatile', 'kind'],
            image: 'images/zodiac/rat.svg'
        },
        {
            name: 'Ox',
            traits: ['diligent', 'dependable', 'strong', 'determined'],
            image: 'images/zodiac/ox.svg'
        },
        {
            name: 'Tiger',
            traits: ['brave', 'confident', 'competitive', 'unpredictable'],
            image: 'images/zodiac/tiger.svg'
        },
        {
            name: 'Rabbit',
            traits: ['quiet', 'elegant', 'kind', 'responsible'],
            image: 'images/zodiac/rabbit.svg'
        },
        {
            name: 'Dragon',
            traits: ['confident', 'intelligent', 'enthusiastic', 'ambitious'],
            image: 'images/zodiac/dragon.svg'
        },
        {
            name: 'Snake',
            traits: ['enigmatic', 'intelligent', 'wise', 'intuitive'],
            image: 'images/zodiac/snake.svg'
        },
        {
            name: 'Horse',
            traits: ['animated', 'active', 'energetic', 'independent'],
            image: 'images/zodiac/horse.svg'
        },
        {
            name: 'Goat',
            traits: ['calm', 'gentle', 'sympathetic', 'creative'],
            image: 'images/zodiac/goat.svg'
        },
        {
            name: 'Monkey',
            traits: ['sharp', 'smart', 'curious', 'mischievous'],
            image: 'images/zodiac/monkey.svg'
        },
        {
            name: 'Rooster',
            traits: ['observant', 'hardworking', 'courageous', 'practical'],
            image: 'images/zodiac/rooster.svg'
        },
        {
            name: 'Dog',
            traits: ['lovely', 'honest', 'prudent', 'loyal'],
            image: 'images/zodiac/dog.svg'
        },
        {
            name: 'Pig',
            traits: ['compassionate', 'generous', 'diligent', 'optimistic'],
            image: 'images/zodiac/pig.svg'
        }
    ];

    readonly zodiacElements: ZodiacElement[] = [
        {
            name: 'Wood',
            traits: ['creative', 'cooperative', 'generous', 'idealistic'],
            image: 'images/elements/wood.svg'
        },
        {
            name: 'Fire',
            traits: ['passionate', 'dynamic', 'energetic', 'adventurous'],
            image: 'images/elements/fire.svg'
        },
        {
            name: 'Earth',
            traits: ['stable', 'practical', 'reliable', 'patient'],
            image: 'images/elements/earth.svg'
        },
        {
            name: 'Metal',
            traits: ['determined', 'ambitious', 'resilient', 'independent'],
            image: 'images/elements/metal.svg'
        },
        {
            name: 'Water',
            traits: ['intuitive', 'adaptable', 'empathetic', 'diplomatic'],
            image: 'images/elements/water.svg'
        }
    ];

    readonly myZodiac = computed<Zodiac | null>(() => {
        const rawDate = this.inputDate();
        const parsedDate = this.parseIsoDate(rawDate);
        if (!parsedDate) {
            return null;
        }

        const chineseYear = this.getChineseYear(parsedDate);
        const signIndex = (((chineseYear - 4) % 12) + 12) % 12;
        const elementIndex = Math.floor((((chineseYear - 4) % 10) + 10) % 10 / 2);
        //werkt omdat de data in de juiste volgorde staat
        //persoonlijk had ik wwarschijnlijk een switch gemaakt en een find of filter uitgevoerd op de array om het teken/element te vinden


        return {
            chineseYear,
            sign: this.zodiacSigns[signIndex],
            element: this.zodiacElements[elementIndex]
        };
    });

    setBirthDate(date: string): void {
        this.inputDate.set(date);
    }

    private formatIsoDate(date: Date): string {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    private parseIsoDate(value: string): Date | null {
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
        console.log('const match = ' + match);
        console.log('input ' + value);
        if (!match) {
            return null;
        }

        const year = Number(match[1]);
        const month = Number(match[2]);
        const day = Number(match[3]);
        const date = new Date(year, month - 1, day);

        if (
            date.getFullYear() !== year ||
            date.getMonth() !== month - 1 ||
            date.getDate() !== day
        ) {
            return null;
        }

        return date;
    }

    private getChineseYear(date: Date): number {
        const formatter = new Intl.DateTimeFormat('en-u-ca-chinese', {
            year: 'numeric',
            month: 'numeric',
            day: 'numeric'
        });
        const relatedYearPart = formatter
            .formatToParts(date)
            .find((part) => (part.type as string) === 'relatedYear');
        console.log(formatter.formatToParts(date));
        if (relatedYearPart) {
            const parsedYear = Number(relatedYearPart.value);
            if (!Number.isNaN(parsedYear)) {
                return parsedYear;
            }
        }

        return date.getFullYear();
    }
}
