import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PageAboutComponent } from './pages/page-about/page-about.component';
import { PageBankComponent } from './pages/page-bank/page-bank.component';
import { PageEggsComponent } from './pages/page-eggs/page-eggs.component';
import { PagePokemonComponent } from './pages/page-pokemon/page-pokemon.component';

const routes: Routes = [
  {path: '', component: PagePokemonComponent},
  {path: 'pokemon', children: [
    {path: 'collection', component: PagePokemonComponent},
    {path: 'eggs', component: PageEggsComponent},
    {path: 'bank', component: PageBankComponent},
  ]},
  {path: 'help', component: PageAboutComponent}
  // {path: '**'}, // 404
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
