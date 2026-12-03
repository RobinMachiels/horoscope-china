import { TestBed } from '@angular/core/testing';
import { ZodiacStore } from './zodiac-store';

describe('ZodiacStore', () => {
  let service: ZodiacStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ZodiacStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should calculate previous Chinese year before Chinese New Year', () => {
    service.setBirthDate('2024-02-09');
    const zodiac = service.myZodiac();
    expect(zodiac?.chineseYear).toBe(2023);
    expect(zodiac?.sign.name).toBe('Rabbit');
    expect(zodiac?.element.name).toBe('Water');
  });

  it('should calculate new Chinese year on Chinese New Year', () => {
    service.setBirthDate('2024-02-10');
    const zodiac = service.myZodiac();
    expect(zodiac?.chineseYear).toBe(2024);
    expect(zodiac?.sign.name).toBe('Dragon');
    expect(zodiac?.element.name).toBe('Wood');
  });

  it('should return null for empty or invalid date', () => {
    service.setBirthDate('');
    expect(service.myZodiac()).toBeNull();
  });
});
