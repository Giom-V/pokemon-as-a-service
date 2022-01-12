import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageReleaseComponent } from './page-release.component';

describe('PageReleaseComponent', () => {
  let component: PageReleaseComponent;
  let fixture: ComponentFixture<PageReleaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PageReleaseComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PageReleaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
