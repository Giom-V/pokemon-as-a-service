import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PickerItemsComponent } from './picker-items.component';

describe('PickerItemsComponent', () => {
  let component: PickerItemsComponent;
  let fixture: ComponentFixture<PickerItemsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PickerItemsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PickerItemsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
