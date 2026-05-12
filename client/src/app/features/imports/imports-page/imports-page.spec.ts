import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImportsPage } from './imports-page';

describe('ImportsPage', () => {
  let component: ImportsPage;
  let fixture: ComponentFixture<ImportsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImportsPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImportsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
