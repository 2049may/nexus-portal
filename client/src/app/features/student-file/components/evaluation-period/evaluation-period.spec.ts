import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvaluationPeriod } from './evaluation-period';

describe('EvaluationPeriod', () => {
  let component: EvaluationPeriod;
  let fixture: ComponentFixture<EvaluationPeriod>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EvaluationPeriod]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EvaluationPeriod);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
