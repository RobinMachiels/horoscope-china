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
});
