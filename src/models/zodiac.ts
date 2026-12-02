export type ZodiacSign = {
    name:string;
    traits:string[];
}

export type ZodiacElement = {
    name:string;
    traits:string[];
}

export interface Zodiac{
    sign:ZodiacSign;
    element:ZodiacElement;
}