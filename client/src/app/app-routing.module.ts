import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PageAboutComponent } from './pages/page-about/page-about.component';
import { PageBankComponent } from './pages/page-bank/page-bank.component';
import { PageEggsComponent } from './pages/page-eggs/page-eggs.component';
import { PagePokedexComponent } from './pages/page-pokedex/page-pokedex.component';
import { PagePokemonComponent } from './pages/page-pokemon/page-pokemon.component';
import { PageReleaseComponent } from './pages/page-release/page-release.component';

const routes: Routes = [
  {path: '', component: PagePokemonComponent},
  {path: 'pokemon', children: [
    {path: 'collection', component: PagePokemonComponent},
    {path: 'eggs', component: PageEggsComponent},
    {path: 'bank', component: PageBankComponent},
    {path: 'release', component: PageReleaseComponent},
    {path: 'pokedex', component: PagePokedexComponent},
  ]},
  {path: 'help', component: PageAboutComponent}
  // {path: '**'}, // 404
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
