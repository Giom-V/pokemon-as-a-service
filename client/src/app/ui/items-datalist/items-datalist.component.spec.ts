import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemsDatalistComponent } from './items-datalist.component';

describe('ItemsDatalistComponent', () => {
  let component: ItemsDatalistComponent;
  let fixture: ComponentFixture<ItemsDatalistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ItemsDatalistComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ItemsDatalistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
