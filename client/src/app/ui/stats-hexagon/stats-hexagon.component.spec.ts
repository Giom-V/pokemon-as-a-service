import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatsHexagonComponent } from './stats-hexagon.component';

describe('StatsHexagonComponent', () => {
  let component: StatsHexagonComponent;
  let fixture: ComponentFixture<StatsHexagonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StatsHexagonComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StatsHexagonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
