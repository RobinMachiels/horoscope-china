import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HoroscopePage } from './horoscope-page';

describe('HoroscopePage', () => {
  let component: HoroscopePage;
  let fixture: ComponentFixture<HoroscopePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HoroscopePage],
    }).compileComponents();

    fixture = TestBed.createComponent(HoroscopePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
