import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageCraftComponent } from './page-craft.component';

describe('PageCraftComponent', () => {
  let component: PageCraftComponent;
  let fixture: ComponentFixture<PageCraftComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PageCraftComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PageCraftComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
