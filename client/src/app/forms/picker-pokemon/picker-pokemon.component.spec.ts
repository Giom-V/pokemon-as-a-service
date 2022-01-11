import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PickerPokemonComponent } from './picker-pokemon.component';

describe('PickerPokemonComponent', () => {
  let component: PickerPokemonComponent;
  let fixture: ComponentFixture<PickerPokemonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PickerPokemonComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PickerPokemonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
