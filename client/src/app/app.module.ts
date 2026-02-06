import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ScaffoldingComponent } from './scaffolding/scaffolding.component';
import {MatBadgeModule} from '@angular/material/badge'
import {MatIconModule} from '@angular/material/icon';
import {MatSidenavModule} from '@angular/material/sidenav'
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatCardModule} from '@angular/material/card';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { CollapsibleCardComponent } from './layout/collapsible-card/collapsible-card.component';
import { PagePokemonComponent } from './pages/page-pokemon/page-pokemon.component';
import { SplashscreenComponent } from './splashscreen/splashscreen.component';
import { PickerPokemonComponent } from './forms/picker-pokemon/picker-pokemon.component';
import { SpritePokemonComponent } from './ui/sprite-pokemon/sprite-pokemon.component';
import {MatTabsModule} from '@angular/material/tabs'
import {MatSlideToggleModule} from '@angular/material/slide-toggle'
import {MatPaginatorModule} from '@angular/material/paginator'
import {MatGridListModule} from '@angular/material/grid-list'
import {MatStepperModule} from '@angular/material/stepper'
import {PokedexDialog } from './dialogs/pokedex/pokedex.component';
import { MAT_DIALOG_DEFAULT_OPTIONS } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { StatsHexagonComponent } from './ui/stats-hexagon/stats-hexagon.component';
import { MoveSpanComponent } from './ui/move-span/move-span.component';
import { MovedexComponent } from './dialogs/movedex/movedex.component';
import { SpriteItemComponent } from './ui/sprite-item/sprite-item.component';
import { PageAboutComponent } from './pages/page-about/page-about.component';
import { PageEggsComponent } from './pages/page-eggs/page-eggs.component';
import { PageBankComponent } from './pages/page-bank/page-bank.component';
import { PageReleaseComponent } from './pages/page-release/page-release.component';
import { PagePokedexComponent } from './pages/page-pokedex/page-pokedex.component';
import { PageBagComponent } from './pages/page-bag/page-bag.component';
import { PageMartComponent } from './pages/page-mart/page-mart.component';
import { MartButtonComponent } from './ui/mart-button/mart-button.component';
import { PageBazaarComponent } from './pages/page-bazaar/page-bazaar.component';
import { MartSectionComponent } from './ui/mart-section/mart-section.component';
import { PageDaycareComponent } from './pages/page-daycare/page-daycare.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PokemonDialogComponent } from './dialogs/pokemon-dialog/pokemon-dialog.component';
import { PageQuestsComponent } from './pages/page-quests/page-quests.component';
import { QuestMedalComponent } from './ui/quest-medal/quest-medal.component';
import { GlobalQuestDonationComponent } from './ui/global-quest-donation/global-quest-donation.component';
import { PageTrainerComponent } from './pages/page-trainer/page-trainer.component';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { PageFarmComponent } from './pages/page-farm/page-farm.component';
import { DialogItemsComponent } from './dialogs/picker-items/picker-items.component';
import { PageGamesComponent } from './pages/page-games/page-games.component';
import { PageBattleComponent } from './pages/page-battle/page-battle.component';
import { HpBarComponent } from './ui/hp-bar/hp-bar.component';
import { PageGtsComponent } from './pages/page-gts/page-gts.component';
import { PokemonDatalistComponent } from './ui/pokemon-datalist/pokemon-datalist.component';
import { ItemsDatalistComponent } from './ui/items-datalist/items-datalist.component';
import { PageTradeComponent } from './pages/page-trade/page-trade.component';
import { PageEncounterComponent } from './pages/page-encounter/page-encounter.component';
import { PageRaidComponent } from './pages/page-raid/page-raid.component';
import { ButtonNotificationsComponent } from './ui/button-notifications/button-notifications.component';
import { ButtonLocationComponent } from './ui/button-location/button-location.component';
import { PageMovedeleterComponent } from './pages/page-movedeleter/page-movedeleter.component';
import { PageMovetutorComponent } from './pages/page-movetutor/page-movetutor.component';
import { ResearchTaskComponent } from './ui/research-task/research-task.component';
import { MatchLogComponent } from './ui/match-log/match-log.component';
import { PageDowseComponent } from './pages/page-dowse/page-dowse.component';
import { ButtonEventsComponent } from './ui/button-events/button-events.component';
import { ButtonCurrencyComponent } from './ui/button-currency/button-currency.component';
import { ButtonTimersComponent } from './ui/button-timers/button-timers.component';
import { CelDialogComponent } from './dialogs/cel-dialog/cel-dialog.component'
import {MatChipsModule} from '@angular/material/chips'
import {MatAutocompleteModule} from '@angular/material/autocomplete'
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { TagComponent } from './dialogs/tag/tag.component';
import { EvolutionComponent } from './ui/evolution/evolution.component';
import { PageSandboxComponent } from './pages/page-sandbox/page-sandbox.component';
import { PageCraftComponent } from './pages/page-craft/page-craft.component';
import { BattlePlayersComponent } from './ui/battle-players/battle-players.component';
import { BattleRaidComponent } from './ui/battle-raid/battle-raid.component';
import { PageVoyageComponent } from './pages/page-voyage/page-voyage.component';
import { ServiceWorkerModule } from '@angular/service-worker';
import { environment } from '../environments/environment';
import { GtsTradeComponent } from './ui/gts-trade/gts-trade.component';
import { FriendSafariComponent } from './ui/friendsafari/friendsafari.component';
import { TradeCardComponent } from './ui/trade-card/trade-card.component';
import { RaidCardComponent } from './ui/raid-card/raid-card.component';
import { PageAdminComponent } from './pages/page-admin/page-admin.component';
import { PageResearchComponent } from './pages/page-research/page-research.component';
import { TypeBoxComponent } from './ui/type-box/type-box.component';
import { PokearthComponent } from './ui/pokearth/pokearth.component';
import { BinocularsComponent } from './ui/binoculars/binoculars.component';
import { VoyageHeaderComponent } from './ui/voyage-header/voyage-header.component';
import { PageAchievementsComponent } from './pages/page-achievements/page-achievements.component';
import { VoyagesMeterComponent } from './ui/voyages-meter/voyages-meter.component';
import { PageChatbotComponent } from './pages/page-chatbot/page-chatbot.component';
import { PrideFlagComponent } from './ui/pride-flag/pride-flag.component'
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatMenuModule} from '@angular/material/menu';
import { SpriteCraftingComponent } from './ui/sprite-crafting/sprite-crafting.component';
import { InfoCardComponent } from './ui/info-card/info-card.component';
import { TypedDialogHeaderComponent } from './ui/typed-dialog-header/typed-dialog-header.component';
import { LottoDrawComponent } from './ui/lotto-draw/lotto-draw.component';
import { ConstellationComponent } from './ui/constellation/constellation.component';
import { PageBattlesimComponent } from './pages/page-battlesim/page-battlesim.component';
import { PageWondertradeComponent } from './pages/page-wondertrade/page-wondertrade.component';
import {MarkdownModule} from 'ngx-markdown'
import { HttpClientModule } from "@angular/common/http";
import { TeraTypeBoxComponent } from './ui/tera-type-box/tera-type-box.component';
import { PokeballSpinnerComponent } from './ui/pokeball-spinner/pokeball-spinner.component';
import { TextIndicatorComponent } from './ui/text-indicator/text-indicator.component';
import { PokegearCompanionComponent } from './ui/pokegear-companion/pokegear-companion.component';
import { PageAuctionsComponent } from './pages/page-auctions/page-auctions.component';
import { PagePwtComponent } from './pages/page-pwt/page-pwt.component';
import { TradingCardComponent } from './ui/trading-card/trading-card.component';
import { PagePurificationComponent } from './pages/page-purification/page-purification.component';
import { ZenModeComponent } from './ui/zen-mode/zen-mode.component';

@NgModule({
  declarations: [
    AppComponent,
    ScaffoldingComponent,
    CollapsibleCardComponent,
    PagePokemonComponent,
    SplashscreenComponent,
    PickerPokemonComponent,
    SpritePokemonComponent,
    PokedexDialog,
    StatsHexagonComponent,
    MoveSpanComponent,
    MovedexComponent,
    SpriteItemComponent,
    PageAboutComponent,
    PageEggsComponent,
    PageBankComponent,
    PageReleaseComponent,
    PagePokedexComponent,
    PageBagComponent,
    PageMartComponent,
    MartButtonComponent,
    PageBazaarComponent,
    MartSectionComponent,
    PageDaycareComponent,
    PokemonDialogComponent,
    PageQuestsComponent,
    QuestMedalComponent,
    GlobalQuestDonationComponent,
    PageTrainerComponent,
    PageFarmComponent,
    DialogItemsComponent,
    PageGamesComponent,
    PageBattleComponent,
    HpBarComponent,
    PageGtsComponent,
    PokemonDatalistComponent,
    ItemsDatalistComponent,
    PageTradeComponent,
    PageEncounterComponent,
    PageRaidComponent,
    ButtonNotificationsComponent,
    ButtonLocationComponent,
    PageMovedeleterComponent,
    PageMovetutorComponent,
    ResearchTaskComponent,
    MatchLogComponent,
    PageDowseComponent,
    ButtonEventsComponent,
    ButtonCurrencyComponent,
    ButtonTimersComponent,
    CelDialogComponent,
    TagComponent,
    EvolutionComponent,
    PageSandboxComponent,
    PageCraftComponent,
    BattlePlayersComponent,
    BattleRaidComponent,
    PageVoyageComponent,
    GtsTradeComponent,
    FriendSafariComponent,
    TradeCardComponent,
    RaidCardComponent,
    PageAdminComponent,
    PageResearchComponent,
    TypeBoxComponent,
    PokearthComponent,
    BinocularsComponent,
    VoyageHeaderComponent,
    PageAchievementsComponent,
    VoyagesMeterComponent,
    PageChatbotComponent,
    PrideFlagComponent,
    SpriteCraftingComponent,
    InfoCardComponent,
    TypedDialogHeaderComponent,
    LottoDrawComponent,
    ConstellationComponent,
    PageBattlesimComponent,
    PageWondertradeComponent,
    TeraTypeBoxComponent,
    PokeballSpinnerComponent,
    TextIndicatorComponent,
    PokegearCompanionComponent,
    PageAuctionsComponent,
    PagePwtComponent,
    TradingCardComponent,
    PagePurificationComponent,
    ZenModeComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    FormsModule,
    MatAutocompleteModule,
    MatBadgeModule,
    MatCardModule,
    MatChipsModule,
    MatGridListModule,
    MatIconModule,
    MatPaginatorModule,
    MatProgressBarModule,
    MatProgressSpinnerModule,
    MatRadioModule,
    MatSelectModule,
    MatSidenavModule,
    MatSlideToggleModule,
    MatSnackBarModule,
    MatStepperModule,
    MatTabsModule,
    MatToolbarModule,
    ReactiveFormsModule,
    MatTooltipModule,
    MatMenuModule,
    MarkdownModule.forRoot(),
    HttpClientModule,
    ServiceWorkerModule.register('ngsw-worker.js', {
      enabled: environment.production,
      // Register the ServiceWorker as soon as the application is stable
      // or after 30 seconds (whichever comes first).
      registrationStrategy: 'registerWhenStable:30000'
    }),
  ],
  providers:  [
    {provide: MAT_DIALOG_DEFAULT_OPTIONS, useValue: {hasBackdrop: false}}
 ],
  // entryComponents: [
  //   PokedexDialog,
  // ],
  bootstrap: [AppComponent]
})
export class AppModule { }
