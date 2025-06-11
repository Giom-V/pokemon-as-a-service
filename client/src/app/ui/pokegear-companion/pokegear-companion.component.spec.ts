import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokegearCompanionComponent } from './pokegear-companion.component';

describe('PokegearCompanionComponent', () => {
  let component: PokegearCompanionComponent;
  let fixture: ComponentFixture<PokegearCompanionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokegearCompanionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PokegearCompanionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
