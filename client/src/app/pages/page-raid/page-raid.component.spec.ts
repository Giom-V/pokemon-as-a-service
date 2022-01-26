import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageRaidComponent } from './page-raid.component';

describe('PageRaidComponent', () => {
  let component: PageRaidComponent;
  let fixture: ComponentFixture<PageRaidComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PageRaidComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PageRaidComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
