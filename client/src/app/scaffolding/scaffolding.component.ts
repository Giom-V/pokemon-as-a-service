/**
 * @fileoverview Main Angular module laying out the content on the page.
 *
 * Equivalent to the earlier 'my-app.js'
 */
import { AfterViewInit, OnDestroy } from '@angular/core';
import { ElementRef, ViewChild } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { ChildrenOutletContexts } from '@angular/router'
import { Subscription } from 'rxjs';
import { Badge } from '../../../../shared/src/badge3';
import { datastore, get } from '../../../../shared/src/pokemon';
import { babyProduced } from '../../../../shared/src/platform/breeding-club';
import { PokemonEntries } from '../../../../shared/src/pokemon-entries';
import { PokemonId } from '../../../../shared/src/pokemon/types';
import { CATCH_CHARM_DPPT, CATCH_CHARM_GSC, CATCH_CHARM_RBY, CATCH_CHARM_RSE, CATCH_CHARM_XY, COMMUNITY_ACHIEVEMENTS, LEGENDARY_ITEM_QUESTS, ONEP_ACHIEVEMENTS, POKEDOLL, PURIFICATIONCHAMBER } from '../../../../shared/src/quests';
import { ACTIVE_RESEARCH } from '../../../../shared/src/research';
import { Users } from '../../../../shared/src/server-types';
import { MassiveOutbreaks, Swarms } from '../../../../shared/src/platform/swarms';
import { ManagerService } from '../dialogs/manager.service';
import { FirebaseService } from '../service/firebase.service';
import { forecastBoss, regionBoss, standardBosses, terrainBoss, timeBoss } from '../../../../shared/src/raid-bosses';
import { AchievementEvent, AchievementsService } from '../service/achievements.service';
import { ENCOUNTER_MAP, ENCOUNTER_CONDITION, HOLD_ITEMS } from '../../../../shared/src/gen/encounter-map';
import { FriendSafariMap } from '../../../../shared/src/friend-safari';
import { BAZAAR, ITEMS } from '../../../../shared/src/items-list';
import { MatDrawerMode } from '@angular/material/sidenav';
import { Globe, Location, LocationId, getTides, getTidesByLocation, isLocationMassiveOutbreak, isEclipse, isMeteorShower } from '../../../../shared/src/locations-list';
import { Voyages } from '../../../../shared/src/voyages';
import { Recipes } from '../../../../shared/src/crafting';
import { EngagementService } from '../engagement.service';
import { LocationService } from '../service/location.service';
import { KeyboardService, OmniRes } from '../service/keyboard.service';
import { MoveTypeMap, SupportMoves } from '../../../../shared/src/gen/type-move-meta';
import randomItem from '../../../../shared/src/random-item';
import { FeedbackService } from '../service/feedback-service.service';
import * as BNatures from '../../../../shared/src/battle/natures'
import * as BMovepool from '../../../../shared/src/battle/movepool'
import * as BController from '../../../../shared/src/battle/battle-controller'
import * as BConditions from '../../../../shared/src/battle/conditions'
import * as BInventory from '../../../../shared/src/battle/inventory'
import * as BMatchup from '../../../../shared/src/battle/matchup'
import * as BStatus from '../../../../shared/src/battle/status'
import * as BTerrain from '../../../../shared/src/battle/terrain'
import * as BType from '../../../../shared/src/battle/typeMultiplier'
import * as BWeather from '../../../../shared/src/battle/weather'
import * as BTypes from '../../../../shared/src/battle/types'
import { raidBattleSettings } from '../../../../shared/src/raid-settings'
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from "@angular/platform-browser";
import { myPokemon } from '../../../../shared/src/badge-inflate';
import { slideInAnimation } from '../ui/animations';
import stringToPokemon from '../../../../shared/src/string-pokemon';
import { PwtBattles, TradingCardRegistry } from '../../../../shared/src/pwt';

declare var window: any;

@Component({
  selector: 'app-scaffolding',
  templateUrl: './scaffolding.component.html',
  styleUrls: ['./scaffolding.component.css'],
  animations: [slideInAnimation],
})
export class ScaffoldingComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('drawer') drawer?: ElementRef
  @ViewChild('refresh') refresh?: ElementRef
  @ViewChild('dialog') dialogPokedex?: ElementRef
  @ViewChild('ddex') ddex?: ElementRef
  @ViewChild('movedialog') movedialog?: ElementRef
  @ViewChild('dmove') dmove?: ElementRef
  @ViewChild('omnisearch') omni?: ElementRef
  @ViewChild('atoast') atoast?: ElementRef<HTMLDivElement>
  firestoreManual: boolean = false
  buddy?: PokemonId
  buddyEmotion = ''
  drawerOpen?: string = 'true'
  drawerMode?: MatDrawerMode = 'side'
  drawerCollapsed = true
  pwaClass = ''
  gate = {
    kanto: false,
    johto: false,
    hoenn: false,
    sinnoh: false,
    kalos: false,
    farm: false,
    bank: false,
    eggs: false,
    raids: false,
    craft: false,
    voyages: false,
    auctions: false,
    pwt: false,
    purification: false,
  }
  achievementEvents: AchievementEvent[] = []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  firebaseListener?: any
  engagement: EngagementService
  cronsViolatingSlo: number
  lastUserLocation: LocationId
  location: Location
  locationForecast: string = 'wb_sunny'
  completedUnclaimedRaids = 0
  completedUnclaimedVoyages = 0
  omniSearch = ''
  omniRes: OmniRes[] = []
  zenMode = false
  zenListener: Subscription;

  get questLabel() {
    const d = new Date()
    if (d.getDate() === 1 && d.getMonth() === 3) return 'NFTs' // April Fools!
    return 'Achievements'
  }

  get completedUnclaimedQuests() {
    return this.achievements.completedUnclaimedQuests
  }

  get completedUnclaimedResearch() {
    return this.achievements.completedUnclaimedResearch
  }

  constructor(
    private firebase: FirebaseService,
    private dialogs: ManagerService,
    private achievements: AchievementsService,
    private locations: LocationService,
    engagement: EngagementService,
    private feedback: FeedbackService,
    private iconRegistry: MatIconRegistry,
    private domSanitizer: DomSanitizer,
    private keyboard: KeyboardService,
    private contexts: ChildrenOutletContexts,
  ) {
    this.engagement = engagement
    this.loadCustomIcons()
  }

  ngOnInit(): void {
    /* For scripting convenience */
    window['firebase'] = this.firebase
    window['badge'] = Badge
    window['Badge'] = Badge
    window['Swarms'] = Swarms
    window['MassiveOutbreaks'] = MassiveOutbreaks
    window['babyProduced'] = babyProduced
    window['ACTIVE_RESEARCH'] = ACTIVE_RESEARCH
    window['datastore'] = datastore
    window['datastoreGet'] = get
    window['LEGENDARY_ITEM_QUESTS'] = LEGENDARY_ITEM_QUESTS
    window['ONEP_ACHIEVEMENTS'] = ONEP_ACHIEVEMENTS
    window['COMMUNITY_ACHIEVEMENTS'] = COMMUNITY_ACHIEVEMENTS
    window['HOLD_ITEMS'] = HOLD_ITEMS
    window['ENCOUNTER_MAP'] = ENCOUNTER_MAP
    window['ENCOUNTER_CONDITION'] = ENCOUNTER_CONDITION
    window['ITEMS'] = ITEMS
    window['BAZAAR'] = BAZAAR
    window['FriendSafariMap'] = FriendSafariMap
    window['Globe'] = Globe
    window['Recipes'] = Recipes
    window['Voyages'] = Voyages
    window['MoveTypeMap'] = MoveTypeMap
    window['SupportMoves'] = SupportMoves
    window['bosses'] = {
      regionBoss: regionBoss,
      terrainBoss: terrainBoss,
      standardBosses: standardBosses,
      forecastBoss: forecastBoss,
      timeBoss: timeBoss,
    }
    window['battle'] = {
      natures: BNatures,
      movepool: BMovepool,
      controller: BController,
      conditions: BConditions,
      inventory: BInventory,
      matchup: BMatchup,
      status: BStatus,
      terrain: BTerrain,
      typeMultiplier: BType,
      weather: BWeather,
      types: BTypes,
      raids: raidBattleSettings,
    }
    window['myPokemon'] = myPokemon
    window['locationFunctions'] = {
      getTides,
      getTidesByLocation,
      isLocationMassiveOutbreak,
      isEclipse,
      isMeteorShower,
    }
    window['stringToPokemon'] = stringToPokemon
    window['pwt'] = {
      battles: PwtBattles,
      cards: TradingCardRegistry,
    }
    this.firebase.init()
    this.firebaseListener = this.firebase.subscribeUser(async user => {
      if (user) {
        this.firestoreManual = user.settings.disableRealtime
        this.gate.kanto = user.hiddenItemsFound.includes(CATCH_CHARM_RBY)
        this.gate.johto = user.hiddenItemsFound.includes(CATCH_CHARM_GSC)
        this.gate.hoenn = user.hiddenItemsFound.includes(CATCH_CHARM_RSE)
        this.gate.sinnoh = user.hiddenItemsFound.includes(CATCH_CHARM_DPPT)
        this.gate.kalos = user.hiddenItemsFound.includes(CATCH_CHARM_XY)
        this.gate.farm = user.items['berrypouch'] > 0 || this.gate.sinnoh
        this.gate.bank = user.items['pokemonboxlink'] > 0
        this.gate.eggs = user.hiddenItemsFound.includes(CATCH_CHARM_GSC) || user.eggs.length > 0
        this.gate.raids = user.hiddenItemsFound.includes(POKEDOLL)
        this.gate.craft = user.items['craftingkit'] > 0
        this.gate.voyages = user.items['voyagepass'] > 0
        this.gate.auctions = this.engagement.isNextUi || user.items['auctionspass'] > 0
        this.gate.pwt = this.engagement.isNextUi || user.items['pwtbattlepass'] > 0
        this.gate.purification = this.engagement.isNextUi || user.hiddenItemsFound.includes(PURIFICATIONCHAMBER)

        this.cronsViolatingSlo = Object.entries(this.engagement.timingMap)
          .filter(([, v]) => v > 0 && Date.now() - v > 1000 * 60 * 60 * 24 * 7)
          .length
        this.processBuddy(user)
        this.completedUnclaimedRaids = user.notifications ?
          user.notifications.filter(n => n.cat === 'RAID_CLAIM').length
          : 0
        this.completedUnclaimedVoyages = user.notifications ?
          user.notifications.filter(n => n.cat === 'VOYAGE_COMPLETE').length
          : 0
        this.updateTheme(user)
        if (user.settings.flagKeyboard || this.engagement.isNextUi) {
          const keyboardInit = this.keyboard.init()
          if (keyboardInit) {
            this.keyboard.omniSearchListener.subscribe(shouldOpen => {
              if (!shouldOpen) return
              this.omniRes = []
              this.omni.nativeElement!.showModal()
            })
            this.zenListener = this.keyboard.zenModeListener.subscribe(() => {
              console.debug('Zen mode hotkey received in component')
              this.zenMode = true
            });
          }
        }
      } else {
        this.firestoreManual = false
      }
      // Apply PWA overlay
      if ('windowControlsOverlay' in navigator && localStorage.getItem('localSetting_overlay') === 'true') {
        // this.pwaClass = 'pwa'
      }
    })
    if (window.innerWidth < 600) {
      this.drawerOpen = 'false'
      this.drawerMode = 'over'
    }
    window.navigator.serviceWorker.register('/assets/cel.js')
    // this.feedback.bind(window)
  }

  ngOnDestroy() {
    this.firebaseListener?.unsubscribe()
    if (this.zenListener) {
      this.zenListener.unsubscribe();
    }
  }

  ngAfterViewInit() {
    this.dialogs.init(
      this.dialogPokedex!,
      this.ddex!,
      this.movedialog!,
      this.dmove!,
    )
    this.achievements.attach(this.atoast, this.achievementEvents)
  }

  /**
   * Gets the first buddy by sorted Pokemon map.
   * @param user User doc
   * @returns
   */
  processBuddy(user: Users.Doc) {
    this.buddy = undefined
    for (const [key] of PokemonEntries(user.pokemon)) {
      const b = new Badge(key)
      if (b.defaultTags?.includes('BUDDY')) {
        this.buddy = key
        this.buddyEmotion = randomItem(['😀', '😁', '😆', '🙃', '😊', '🤨'])
        console.debug('You have a buddy!', key)
        return
      }
    }
  }

  async refreshUser() {
    await this.firebase.refreshUser()
  }

  async logout() {
    await this.firebase.logout()
    window.location.href = 'https://pokemon.com' // Bye
  }

  loadCustomIcons() {
    const icons = {
      // Battle Icons
      'battle-traditional': 'images/sprites/icons/menu-battle2.svg',
      'battle-red': 'images/sprites/icons/battle-red.svg',
      'battle-crystal': 'images/sprites/icons/battle-crystal.svg',
      'battle-emerald': 'images/sprites/icons/battle-emerald.svg',
      'battle-platinum': 'images/sprites/icons/battle-platinum.svg',
      'battle-plasma': 'images/sprites/icons/battle-plasma.svg',
      'battle-kalos': 'images/sprites/icons/battle-kalos.svg',
      'battle-sky': 'images/sprites/icons/battle-sky.svg',
      'battle-alolan': 'images/sprites/icons/battle-alolan.svg',
      'battle-ultra': 'images/sprites/icons/battle-ultra.svg',
      'battle-galar': 'images/sprites/icons/battle-galar.svg',
      'battle-galardlc': 'images/sprites/icons/battle-galardlc.svg',
      'battle-arceus': 'images/sprites/icons/battle-arceus.svg',
      'battle-paldea': 'images/sprites/icons/battle-paldea.svg',
      'battle-paldeadlc': 'images/sprites/icons/battle-paldeadlc.svg',
      'battle-prime': 'images/sprites/icons/battle-prime.svg',
      'battle-tiny': 'images/sprites/icons/battle-tiny.svg',
      'battle-beginner': 'images/sprites/icons/battle-beginner.svg',
      'battle-lumiose': 'images/sprites/icons/battle-lumiose.svg',
      'battle-lumiosedlc': 'images/sprites/icons/battle-lumiosedlc.svg',
      // Menu Icons
      'menu-about': 'images/sprites/icons/menu-about.svg',
      'menu-achievements': 'images/sprites/icons/menu-achievements.svg',
      'menu-admin': 'images/sprites/icons/menu-admin.svg',
      'menu-auctions': 'images/sprites/icons/menu-auctions.svg',
      'menu-bag': 'images/sprites/icons/menu-bag.svg',
      'menu-bank': 'images/sprites/icons/menu-bank.svg',
      'menu-battle': 'images/sprites/icons/menu-battle2.svg',
      'menu-bazaar': 'images/sprites/icons/menu-bazaar.svg',
      'menu-crafting': 'images/sprites/icons/menu-crafting.svg',
      'menu-daycare': 'images/sprites/icons/menu-daycare.svg',
      'menu-deleter': 'images/sprites/icons/menu-deleter.svg',
      'menu-egg': 'images/sprites/icons/menu-egg.svg',
      'menu-encounters': 'images/sprites/icons/menu-encounters.svg',
      'menu-farm': 'images/sprites/icons/menu-farm.svg',
      'menu-games': 'images/sprites/icons/menu-games.svg',
      'menu-gts': 'images/sprites/icons/menu-gts.svg',
      'menu-mart': 'images/sprites/icons/menu-mart.svg',
      'menu-pokeball': 'images/sprites/icons/menu-pokeball.svg',
      'menu-pokedex': 'images/sprites/icons/menu-pokedex.svg',
      'menu-pokegear': 'images/sprites/icons/menu-pokegear.svg',
      'menu-purify': 'images/sprites/icons/menu-purify.svg',
      'menu-pwt': 'images/sprites/icons/menu-pwt.svg',
      'menu-quests': 'images/sprites/icons/menu-quests.svg',
      'menu-raids': 'images/sprites/icons/menu-raids.svg',
      'menu-release': 'images/sprites/icons/menu-release.svg',
      'menu-research': 'images/sprites/icons/menu-research.svg',
      'menu-trade': 'images/sprites/icons/menu-trade.svg',
      'menu-trainer': 'images/sprites/icons/menu-trainer.svg',
      'menu-tutor': 'images/sprites/icons/menu-tutor.svg',
      'menu-voyages': 'images/sprites/icons/menu-voyages.svg',
      'menu-wonder': 'images/sprites/icons/menu-wonder.svg',
      'menu-wonder2': 'images/sprites/icons/menu-wonder.svg',
      // Map Icons
      'moon-1q': 'images/sprites/icons/moon-1q.svg',
      'moon-3q': 'images/sprites/icons/moon-3q.svg',
      'moon-full': 'images/sprites/icons/moon-full.svg',
      'moon-nc': 'images/sprites/icons/moon-nc.svg',
      'moon-new': 'images/sprites/icons/moon-new.svg',
      'moon-ng': 'images/sprites/icons/moon-ng.svg',
      'moon-xc': 'images/sprites/icons/moon-xc.svg',
      'moon-xg': 'images/sprites/icons/moon-xg.svg',
      'tod-day': 'images/sprites/icons/tod-day.svg',
      'tod-dusk': 'images/sprites/icons/tod-dusk.svg',
      'tod-night': 'images/sprites/icons/tod-night.svg',
      'high-tide': 'images/sprites/icons/high-tide.svg',
      'low-tide': 'images/sprites/icons/low-tide.svg',
      'map-flower': 'images/sprites/icons/map-flower.svg',
      'map-icy': 'images/sprites/icons/map-icy.svg',
      'map-magnetic': 'images/sprites/icons/map-magnetic.svg',
      'map-meteor': 'images/sprites/icons/map-meteor.svg',
      'map-moss': 'images/sprites/icons/map-moss.svg',
      // Types
      'type-Normal': 'images/sprites/icons/type-Normal.svg',
      'type-Ice': 'images/sprites/icons/type-Ice.svg',
      'type-Grass': 'images/sprites/icons/type-Grass.svg',
      'type-Poison': 'images/sprites/icons/type-Poison.svg',
      'type-Bug': 'images/sprites/icons/type-Bug.svg',
      'type-Water': 'images/sprites/icons/type-Water.svg',
      'type-Fire': 'images/sprites/icons/type-Fire.svg',
      'type-Flying': 'images/sprites/icons/type-Flying.svg',
      'type-Fighting': 'images/sprites/icons/type-Fighting.svg',
      'type-Electric': 'images/sprites/icons/type-Electric.svg',
      'type-Ground': 'images/sprites/icons/type-Ground.svg',
      'type-Rock': 'images/sprites/icons/type-Rock.svg',
      'type-Ghost': 'images/sprites/icons/type-Ghost.svg',
      'type-Psychic': 'images/sprites/icons/type-Psychic.svg',
      'type-Dragon': 'images/sprites/icons/type-Dragon.svg',
      'type-Dark': 'images/sprites/icons/type-Dark.svg',
      'type-Steel': 'images/sprites/icons/type-Steel.svg',
      'type-Fairy': 'images/sprites/icons/type-Fairy.svg',
      'gmax': 'images/sprites/icons/gmax.svg',
      // Egg Groups
      'egg-monster': 'images/sprites/icons/shape-bipedal-tail.svg', // shape-bipedal-tail
      'egg-human-like': 'images/sprites/icons/shape-bipedal-tailless.svg', // shape-bipedal-tailless
      'egg-water 1': 'images/sprites/icons/shape-head-legs.svg', // shape-head-legs
      'egg-water 2': 'images/sprites/icons/shape-fin.svg', // shape-with-fins
      'egg-water 3': 'images/sprites/icons/shape-tentacles.svg', // shape-tentacles
      'egg-bug': 'images/sprites/icons/shape-insectoid.svg', // shape-insectoid
      'egg-mineral': 'images/sprites/icons/shape-head-arms.svg', // shape-head-arms
      'egg-flying': 'images/sprites/icons/shape-wings.svg', // shape-single-wing 
      'egg-amorphous': 'images/sprites/icons/shape-multiple-bodies.svg', // shape-multiple-bodies
      'egg-field': 'images/sprites/icons/shape-quadruped.svg', // shape-quadruped
      'egg-fairy': 'images/sprites/icons/shape-two-wings.svg', // shape-two-wings
      'egg-grass': 'images/sprites/icons/shape-bipedal-base.svg', // shape-head-base
      'egg-dragon': 'images/sprites/icons/shape-serpentine.svg', // shape-serpentine
      // Misc
      'delibird-face': 'images/sprites/icons/delibird-face.svg',
      'delibird-full': 'images/sprites/icons/delibird-full.svg',
    }
    for (const [name, url] of Object.entries(icons)) {
      // console.debug('    > icon register', name)
      this.iconRegistry.addSvgIcon(name, this.domSanitizer.bypassSecurityTrustResourceUrl(url))
    }
    console.debug('Icon Registry is configured')
  }

  omniFilter() {
    // Here's our initial collection of search results
    window.requestAnimationFrame(() => {
      this.omniRes = this.keyboard.runSearch(this.omniSearch)
    })
  }

  omniNavigate() {
    this.omniSearch = '' //reset
    this.omni.nativeElement!.close()
  }

  updateTheme(user: Users.Doc) {
    if (user.settings!.theme === 'dark') {
      localStorage.setItem('darktheme', 'true')
      window.setDarkMode(true)
    } else  if (user.settings!.theme === 'light') {
      localStorage.setItem('darktheme', 'false')
      window.setDarkMode(false)
    } else {
      localStorage.setItem('darktheme', 'false')
      const dark = window.matchMedia('(prefers-color-scheme: dark)').matches
      window.setDarkMode(dark)
    }
  }

  getRouteAnimationData() {
    // console.log('grad', this.contexts.getContext('primary')?.route)
    return this.contexts.getContext('primary')?.route?.snapshot?.data?.['animation'];
  }
}
