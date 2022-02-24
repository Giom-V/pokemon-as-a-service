import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageDowseComponent } from './page-dowse.component';

describe('PageDowseComponent', () => {
  let component: PageDowseComponent;
  let fixture: ComponentFixture<PageDowseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PageDowseComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PageDowseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
