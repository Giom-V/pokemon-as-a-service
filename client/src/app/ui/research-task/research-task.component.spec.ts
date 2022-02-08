import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResearchTaskComponent } from './research-task.component';

describe('ResearchTaskComponent', () => {
  let component: ResearchTaskComponent;
  let fixture: ComponentFixture<ResearchTaskComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ResearchTaskComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ResearchTaskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
