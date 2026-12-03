export type ZodiacSign = {
    name: string;
    traits: string[];
    image: string;
};

export type ZodiacElement = {
    name: string;
    traits: string[];
    image: string;
};

export interface Zodiac {
    chineseYear: number;
    sign: ZodiacSign;
    element: ZodiacElement;
}