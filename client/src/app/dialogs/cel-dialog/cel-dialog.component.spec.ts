import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CelDialogComponent } from './cel-dialog.component';

describe('CelDialogComponent', () => {
  let component: CelDialogComponent;
  let fixture: ComponentFixture<CelDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CelDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CelDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
