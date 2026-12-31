import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationSuppression } from './reservation-suppression';

describe('ReservationSuppression', () => {
  let component: ReservationSuppression;
  let fixture: ComponentFixture<ReservationSuppression>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservationSuppression],
    }).compileComponents();

    fixture = TestBed.createComponent(ReservationSuppression);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
