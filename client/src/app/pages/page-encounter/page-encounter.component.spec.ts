import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageEncounterComponent } from './page-encounter.component';

describe('PageEncounterComponent', () => {
  let component: PageEncounterComponent;
  let fixture: ComponentFixture<PageEncounterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PageEncounterComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PageEncounterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
