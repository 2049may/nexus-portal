import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImportApogee } from './import-apogee';

describe('ImportApogee', () => {
  let component: ImportApogee;
  let fixture: ComponentFixture<ImportApogee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImportApogee]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImportApogee);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
