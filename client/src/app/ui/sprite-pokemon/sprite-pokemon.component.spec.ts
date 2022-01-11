import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpritePokemonComponent } from './sprite-pokemon.component';

describe('SpritePokemonComponent', () => {
  let component: SpritePokemonComponent;
  let fixture: ComponentFixture<SpritePokemonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SpritePokemonComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SpritePokemonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
