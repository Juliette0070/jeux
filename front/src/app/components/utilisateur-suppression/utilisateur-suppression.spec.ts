import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UtilisateurSuppression } from './utilisateur-suppression';

describe('UtilisateurSuppression', () => {
  let component: UtilisateurSuppression;
  let fixture: ComponentFixture<UtilisateurSuppression>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UtilisateurSuppression],
    }).compileComponents();

    fixture = TestBed.createComponent(UtilisateurSuppression);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
