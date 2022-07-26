import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BattleRaidComponent } from './battle-raid.component';

describe('BattleRaidComponent', () => {
  let component: BattleRaidComponent;
  let fixture: ComponentFixture<BattleRaidComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BattleRaidComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BattleRaidComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
