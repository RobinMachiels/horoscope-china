import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ZodiacSign } from './zodiac-sign';

describe('ZodiacSign', () => {
  let component: ZodiacSign;
  let fixture: ComponentFixture<ZodiacSign>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZodiacSign],
    }).compileComponents();

    fixture = TestBed.createComponent(ZodiacSign);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
