import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JeuSuppression } from './jeu-suppression';

describe('JeuSuppression', () => {
  let component: JeuSuppression;
  let fixture: ComponentFixture<JeuSuppression>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JeuSuppression],
    }).compileComponents();

    fixture = TestBed.createComponent(JeuSuppression);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
