import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpriteItemComponent } from './sprite-item.component';

describe('SpriteItemComponent', () => {
  let component: SpriteItemComponent;
  let fixture: ComponentFixture<SpriteItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SpriteItemComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SpriteItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
