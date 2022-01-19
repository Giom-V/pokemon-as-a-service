import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestMedalComponent } from './quest-medal.component';

describe('QuestMedalComponent', () => {
  let component: QuestMedalComponent;
  let fixture: ComponentFixture<QuestMedalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuestMedalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuestMedalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
