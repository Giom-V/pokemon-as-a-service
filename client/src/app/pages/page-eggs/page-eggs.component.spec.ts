import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageEggsComponent } from './page-eggs.component';

describe('PageEggsComponent', () => {
  let component: PageEggsComponent;
  let fixture: ComponentFixture<PageEggsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PageEggsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PageEggsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
