import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageMovetutorComponent } from './page-movetutor.component';

describe('PageMovetutorComponent', () => {
  let component: PageMovetutorComponent;
  let fixture: ComponentFixture<PageMovetutorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PageMovetutorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PageMovetutorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
