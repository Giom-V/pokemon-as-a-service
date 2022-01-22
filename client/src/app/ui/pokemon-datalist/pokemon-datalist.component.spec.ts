import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonDatalistComponent } from './pokemon-datalist.component';

describe('PokemonDatalistComponent', () => {
  let component: PokemonDatalistComponent;
  let fixture: ComponentFixture<PokemonDatalistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PokemonDatalistComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PokemonDatalistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
