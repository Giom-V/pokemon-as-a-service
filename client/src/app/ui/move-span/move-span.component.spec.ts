import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoveSpanComponent } from './move-span.component';

describe('MoveSpanComponent', () => {
  let component: MoveSpanComponent;
  let fixture: ComponentFixture<MoveSpanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MoveSpanComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MoveSpanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
