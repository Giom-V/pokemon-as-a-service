import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PageAboutComponent } from './pages/page-about/page-about.component';
import { PageAchievementsComponent } from './pages/page-achievements/page-achievements.component';
import { PageAdminComponent } from './pages/page-admin/page-admin.component';
import { PageBagComponent } from './pages/page-bag/page-bag.component';
import { PageBankComponent } from './pages/page-bank/page-bank.component';
import { PageBattleComponent } from './pages/page-battle/page-battle.component';
import { PageBazaarComponent } from './pages/page-bazaar/page-bazaar.component';
import { PageCraftComponent } from './pages/page-craft/page-craft.component';
import { PageDaycareComponent } from './pages/page-daycare/page-daycare.component';
import { PageDowseComponent } from './pages/page-dowse/page-dowse.component';
import { PageEggsComponent } from './pages/page-eggs/page-eggs.component';
import { PageEncounterComponent } from './pages/page-encounter/page-encounter.component';
import { PageFarmComponent } from './pages/page-farm/page-farm.component';
import { PageGamesComponent } from './pages/page-games/page-games.component';
import { PageGtsComponent } from './pages/page-gts/page-gts.component';
import { PageMartComponent } from './pages/page-mart/page-mart.component';
import { PageMovedeleterComponent } from './pages/page-movedeleter/page-movedeleter.component';
import { PageMovetutorComponent } from './pages/page-movetutor/page-movetutor.component';
import { PagePokedexComponent } from './pages/page-pokedex/page-pokedex.component';
import { PagePokemonComponent } from './pages/page-pokemon/page-pokemon.component';
import { PageQuestsComponent } from './pages/page-quests/page-quests.component';
import { PageRaidComponent } from './pages/page-raid/page-raid.component';
import { PageReleaseComponent } from './pages/page-release/page-release.component';
import { PageResearchComponent } from './pages/page-research/page-research.component';
import { PageSandboxComponent } from './pages/page-sandbox/page-sandbox.component';
import { PageTradeComponent } from './pages/page-trade/page-trade.component';
import { PageTrainerComponent } from './pages/page-trainer/page-trainer.component';
import { PageVoyageComponent } from './pages/page-voyage/page-voyage.component';
import { PageChatbotComponent } from './pages/page-chatbot/page-chatbot.component';
import { PageBattlesimComponent } from './pages/page-battlesim/page-battlesim.component';
import { PageWondertradeComponent } from './pages/page-wondertrade/page-wondertrade.component';
import { PageAuctionsComponent } from './pages/page-auctions/page-auctions.component';
import { PagePwtComponent } from './pages/page-pwt/page-pwt.component';
import { PagePurificationComponent } from './pages/page-purification/page-purification.component';

const routes: Routes = [
  {path: '', component: PagePokemonComponent},
  {path: 'dowsing', component: PageDowseComponent},
  {path: 'pokemon', children: [
    {path: 'collection', component: PagePokemonComponent, data: {animation: 'p/c'}},
    {path: 'eggs', component: PageEggsComponent, data: {animation: 'p/e'}},
    {path: 'bank', component: PageBankComponent, data: {animation: 'p/b'}},
    {path: 'release', component: PageReleaseComponent, data: {animation: 'p/r'}},
    {path: 'pokedex', component: PagePokedexComponent, data: {animation: 'p/p'}},
    {path: 'catch', component: PageEncounterComponent, data: {animation: 'p/ca'}},
    {path: 'deleter', component: PageMovedeleterComponent, data: {animation: 'p/d'}},
    {path: 'tutor', component: PageMovetutorComponent, data: {animation: 'p/t'}},
  ]},
  {path: 'items', children: [
    {path: 'bag', component: PageBagComponent, data: {animation: 'i/b'}},
    {path: 'mart', component: PageMartComponent, data: {animation: 'i/m'}},
    {path: 'bazaar', component: PageBazaarComponent, data: {animation: 'i/ba'}},
    {path: 'craft', component: PageCraftComponent, data: {animation: 'i/c'}},
  ]},
  {path: 'multiplayer', children: [
    {path: 'auctions', component: PageAuctionsComponent, data: {animation: 'm/a'}},
    {path: 'battle', component: PageBattleComponent, data: {animation: 'm/b'}},
    {path: 'battlesim', component: PageBattlesimComponent, data: {animation: 'm/ba'}},
    {path: 'daycare', component: PageDaycareComponent, data: {animation: 'm/d'}},
    {path: 'nursery', component: PageDaycareComponent, data: {animation: 'm/n'}},
    {path: 'gts', component: PageGtsComponent, data: {animation: 'm/g'}},
    {path: 'pwt', component: PagePwtComponent, data: {animation: 'm/pwt'}},
    {path: 'trade', component: PageTradeComponent, data: {animation: 'm/t'}},
    {path: 'raids', component: PageRaidComponent, data: {animation: 'm/r'}},
    {path: 'voyages', component: PageVoyageComponent, data: {animation: 'm/v'}},
    {path: 'wonder', component: PageWondertradeComponent, data: {animation: 'm/w'}},
  ]},
  {path: 'base', children: [
    {path: 'gamecorner', component: PageGamesComponent, data: {animation: 'b/g'}},
    {path: 'farm', component: PageFarmComponent, data: {animation: 'b/f'}},
    {path: 'quests', component: PageQuestsComponent, data: {animation: 'b/q'}},
    {path: 'achievements', component: PageAchievementsComponent, data: {animation: 'b/a'}},
    {path: 'research', component: PageResearchComponent, data: {animation: 'b/r'}},
    {path: 'soundtest', component: PageResearchComponent, data: {animation: 'b/s'}},
    {path: 'purification', component: PagePurificationComponent, data: {animation: 'b/p'}},
  ]},
  {path: 'profile', children: [
    {path: 'trainer', component: PageTrainerComponent, data: {animation: 'p/t'}},
  ]},
  {path: 'about', component: PageAboutComponent, data: {animation: 'a/'}},
  {path: 'help', component: PageAboutComponent, data: {animation: 'h/'}},
  {path: 'admin', component: PageAdminComponent, data: {animation: 'ad/'}},
  // URL compat
  {path: 'box', component: PagePokemonComponent, data: {animation: 'b/'}},
  {path: 'box-release', component: PageReleaseComponent, data: {animation: 'br/'}},
  {path: 'pokedex', component: PagePokedexComponent, data: {animation: 'p/'}},
  {path: 'bag', component: PageBagComponent, data: {animation: 'ba/'}},
  {path: 'mart', component: PageMartComponent, data: {animation: 'm/'}},
  {path: 'encounters', component: PageEncounterComponent, data: {animation: 'e/'}},
  {path: 'gts', component: PageGtsComponent, data: {animation: 'g/'}},
  {path: 'lottery', component: PageGamesComponent, data: {animation: 'l/'}},
  {path: 'daycare', component: PageDaycareComponent, data: {animation: 'd/'}},
  {path: 'battle-stadium', component: PageBattleComponent, data: {animation: 'bs/'}},
  {path: 'farm', component: PageFarmComponent, data: {animation: 'f/'}},
  {path: 'quests', component: PageQuestsComponent, data: {animation: 'q'}},
  {path: 'trainer', component: PageTrainerComponent, data: {animation: 't/'}},
  {path: 'raids', component: PageRaidComponent, data: {animation: 'r/'}},
  {path: 'trade', component: PageTradeComponent, data: {animation: 'tr/'}},
  {path: 'sandbox', component: PageSandboxComponent, data: {animation: 'sa/'}},
  {path: 'chat', component: PageChatbotComponent, data: {animation: 'chat/'}},
  // {path: '**'}, // 404
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
