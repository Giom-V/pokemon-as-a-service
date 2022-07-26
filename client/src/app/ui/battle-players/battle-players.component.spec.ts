import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BattlePlayersComponent } from './battle-players.component';

describe('BattlePlayersComponent', () => {
  let component: BattlePlayersComponent;
  let fixture: ComponentFixture<BattlePlayersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BattlePlayersComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BattlePlayersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
