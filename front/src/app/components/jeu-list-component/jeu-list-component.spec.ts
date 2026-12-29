import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JeuListComponent } from './jeu-list-component';

describe('JeuListComponent', () => {
  let component: JeuListComponent;
  let fixture: ComponentFixture<JeuListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JeuListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(JeuListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
