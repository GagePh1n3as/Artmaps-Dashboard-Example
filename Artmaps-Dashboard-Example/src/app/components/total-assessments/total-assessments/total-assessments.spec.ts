import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TotalAssessments } from './total-assessments';

describe('TotalAssessments', () => {
  let component: TotalAssessments;
  let fixture: ComponentFixture<TotalAssessments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TotalAssessments]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TotalAssessments);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
