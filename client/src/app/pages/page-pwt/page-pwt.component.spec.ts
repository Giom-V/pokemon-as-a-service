import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagePwtComponent } from './page-pwt.component';

describe('PagePwtComponent', () => {
  let component: PagePwtComponent;
  let fixture: ComponentFixture<PagePwtComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PagePwtComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PagePwtComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
