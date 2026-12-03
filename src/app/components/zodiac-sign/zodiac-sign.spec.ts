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
    fixture.componentRef.setInput('label', 'Dierenriemteken');
    fixture.componentRef.setInput('title', 'Dragon');
    fixture.componentRef.setInput('traits', ['confident', 'intelligent']);
    fixture.componentRef.setInput('image', 'images/zodiac/dragon.svg');
    fixture.componentRef.setInput('imageAlt', 'Illustratie van Dragon');
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
