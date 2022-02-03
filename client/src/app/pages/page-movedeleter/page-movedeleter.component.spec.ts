import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageMovedeleterComponent } from './page-movedeleter.component';

describe('PageMovedeleterComponent', () => {
  let component: PageMovedeleterComponent;
  let fixture: ComponentFixture<PageMovedeleterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PageMovedeleterComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PageMovedeleterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
