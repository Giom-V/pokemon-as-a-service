import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagePokedexComponent } from './page-pokedex.component';

describe('PagePokedexComponent', () => {
  let component: PagePokedexComponent;
  let fixture: ComponentFixture<PagePokedexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PagePokedexComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PagePokedexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
