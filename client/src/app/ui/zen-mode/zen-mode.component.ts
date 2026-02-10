import { Component, ElementRef, EventEmitter, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { FirebaseListener, FirebaseService } from '../../service/firebase.service';
import { LocationService } from '../../service/location.service';
import { Globe, Location, iconMap } from '../../../../../shared/src/locations-list';
import randomItem from '../../../../../shared/src/random-item';
import { Users } from '../../../../../shared/src/server-types';
import spacetime, { Spacetime } from 'spacetime';
import { Event, Events, EventId } from '../../../../../shared/src/events';

@Component({
  selector: 'app-zen-mode',
  templateUrl: './zen-mode.component.html',
  styleUrls: ['./zen-mode.component.css']
})
export class ZenModeComponent implements OnInit, OnDestroy {
  @Output() close = new EventEmitter<void>();
  @ViewChild('zenmodal') zenModal: ElementRef<HTMLDialogElement>;

  darmanitanImage = 'images/sprites/darmanitanzen.png';
  macroCosmosLogo: string;
  macroCosmosName: string;
  location: Location;
  time: string;
  events: string;
  userListener: FirebaseListener;
  forecast: string;
  forecastIcon: string;

  private macroCosmosLogos: Record<string, string> = {
    'Macro Cosmos Rail': 'images/sprites/icons/macro-cosmos-rail.png',
    'Rondo Floral': 'images/sprites/icons/macro-cosmos-pj-rondofloral.png',
    'Galar Post Office': 'images/sprites/icons/macro-cosmos-pj-postoffice.png',
    'Huoguo Hot Pot': 'images/sprites/icons/macro-cosmos-pj-huoguohotpot.png',
    'GAME FREAK': 'images/sprites/icons/macro-cosmos-pj-gamefreak.png',
    'Hijiki Oka': 'images/sprites/icons/macro-cosmos-pj-hijikioka.png',
    'Mach Motors': 'images/sprites/icons/macro-cosmos-pj-machmotors.png',
    'Budew Drop Inn': 'images/sprites/icons/macro-cosmos-budewdropinn.png',
    'Macro Cosmos Air': 'images/sprites/icons/macro-cosmos-air.png',
    'Galar Minerals': 'images/sprites/icons/macro-cosmos-pj-galarminerals.png',
    'Telescreen': 'images/sprites/icons/macro-cosmos-pj-telescreen.png',
    'Macro Cosmos TV': 'images/sprites/icons/macro-cosmos-tv.png',
    'The Captain\'s Table': 'images/sprites/icons/macro-cosmos-pj-captainstable.png',
    'Macro Cosmos Cargo': 'images/sprites/icons/macro-cosmos-cargo.png',
    'Timburr Builders': 'images/sprites/icons/macro-cosmos-pj-timburrbuilders.png',
    'Macro Cosmos Tech': 'images/sprites/icons/macro-cosmos-tech.png',
    'Turffield Orchards': 'images/sprites/icons/macro-cosmos-pj-turffieldorchards.png',
    'Galar Fire Station': 'images/sprites/icons/macro-cosmos-pj-firestation.png',
    'Yoshida\'s Coffee': 'images/sprites/icons/macro-cosmos-pj-yoshidascoffee.png',
    'No. 1 Pharmacy': 'images/sprites/icons/macro-cosmos-pj-no1pharmacy.png',
    'Bookmark': 'images/sprites/icons/macro-cosmos-pj-bookmark.png',
    'Sono Qui': 'images/sprites/icons/macro-cosmos-pj-sonoqui.png',
    'Celebrity': 'images/sprites/icons/macro-cosmos-pj-celebrity.png',
    'Rose of the Rondelands': 'images/sprites/icons/macro-cosmos-pj-roseoftherondelands.png',
    'Defog': 'images/sprites/icons/macro-cosmos-pj-defog.png',
    'Growsures': 'images/sprites/icons/macro-cosmos-pj-growsures.png',
    'Macro Cosmos Net': 'images/sprites/icons/macro-cosmos-net.png',
    'Macro Cosmos Energy': 'images/sprites/icons/macro-cosmos-energy.png',
    'Steelix Railcars': 'images/sprites/icons/macro-cosmos-pj-steelixrailcars.png',
    'RKS Labs': 'images/sprites/icons/macro-cosmos-pj-rkslabs.png',
    'Good Fit': 'images/sprites/icons/macro-cosmos-pj-goodfit.png',
    'Wyndon Monorail': 'images/sprites/icons/macro-cosmos-pj-wyndonmonorail.png',
    'Densoku': 'images/sprites/icons/macro-cosmos-pj-densoku.png',
    'Macro Cosmos Media': 'images/sprites/icons/macro-cosmos-media.png',
    'Galar Taxi': 'images/sprites/icons/macro-cosmos-pj-galartaxi.png',
    'Jet Setter': 'images/sprites/icons/macro-cosmos-pj-jetsetter.png',
    'Spikemuth Commerce': 'images/sprites/icons/macro-cosmos-pj-spikemuthcommerce.png',
    'Rose Tower': 'images/sprites/icons/macro-cosmos-rosetower.png',
    'Bob\'s Your Uncle': 'images/sprites/icons/macro-cosmos-pj-bobsyouruncle.png',
    'Gramophone Records': 'images/sprites/icons/macro-cosmos-pj-gramophonerecords.png',
    'Porcini': 'images/sprites/icons/macro-cosmos-pj-porcini.png',
    'Macro Cosmos Construction': 'images/sprites/icons/macro-cosmos-construction.png',
    'Macro Cosmos Insurance': 'images/sprites/icons/macro-cosmos-insurance.png',
    'Hotel Ionia': 'images/sprites/icons/macro-cosmos-pj-hotelionia.png',
    'Lass': 'images/sprites/icons/macro-cosmos-pj-lass.png',
    'Macro Cosmos Bank': 'images/sprites/icons/macro-cosmos-bank.png',
    'Surf Shipping': 'images/sprites/icons/macro-cosmos-pj-surfshipping.png',
    'Daily Discovery': 'images/sprites/icons/macro-cosmos-pj-dailydiscovery.png',
    'Hammerlocke University': 'images/sprites/icons/macro-cosmos-pj-hammerlockeuniversity.png',
    'Macro Cosmos Freight': 'images/sprites/icons/macro-cosmos-freight.png',
    'Northern Delights': 'images/sprites/icons/macro-cosmos-pj-northerndelights.png',
    'Wailord Aquaculture': 'images/sprites/icons/macro-cosmos-pj-wailordaquaculture.png',
    'Cozy Fried Kitchen': 'images/sprites/icons/macro-cosmos-pj-cozyfriedkitchen.png',
    'Macro Cosmos Living': 'images/sprites/icons/macro-cosmos-living.png',
    'Pelipper Couriers': 'images/sprites/icons/macro-cosmos-pj-pelippercouriers.png',
    'Lapras Shipwrights': 'images/sprites/icons/macro-cosmos-pj-laprasshipwrights.png',
    'Galar Police': 'images/sprites/icons/macro-cosmos-pj-police.png',
    'Macro Cosmos Brokerage': 'images/sprites/icons/macro-cosmos-brokerage.png',
    'Dream Dairy': 'images/sprites/icons/macro-cosmos-pj-dreamdairy.png',
  };

  constructor(
    private firebaseService: FirebaseService,
    private locationService: LocationService,
  ) { }

  user?: Users.Doc;
  isGalarian = Math.random() < 0.1;

  ngOnInit(): void {
    const [name, url] = randomItem(Object.entries(this.macroCosmosLogos));
    this.macroCosmosName = name;
    this.macroCosmosLogo = url;
    setInterval(() => {
      this.updateTime();
      this.updateEvents();
    }, 1000 * 60);

    this.userListener = this.firebaseService.subscribeUser(async (user: Users.Doc) => {
      if (user) {
        const locationId = user.location;
        // this.location = await this.locationService.getLocation(locationId);
        this.location = Globe[locationId];
        const forecast = await this.locationService.getForecast(locationId)
        this.forecast = forecast
        this.forecastIcon = iconMap[forecast]
        this.user = user;
      }
      this.zenModal.nativeElement.showModal();
      this.updateTime();
      this.updateEvents();
    });

    this.requestFullscreen();
    if (this.isGalarian) {
      this.darmanitanImage = 'images/sprites/darmanitanzengalarian.png';
    }
  }

  ngOnDestroy(): void {
    if (this.userListener) {
      this.userListener.unsubscribe();
    }
  }

  requestFullscreen() {
    const elem = document.documentElement;
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    }
  }

  closeFullscreen() {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
    this.close.emit();
  }

  updateTime() {
    if (!this.location) return;
    let loc = spacetime()
    loc = loc.goto(this.location.timezone)
    this.time = loc.format('{time}') 
  }

  updateEvents() {
    this.events = Object.entries(Events)
      .filter(([_, value]) => {
        return value.isActive(this.user)
      })
      .map(([key, value]) => {
        return {
          ...value, key
        }
      })
      .map(e => e.title)
      .join('\n\n')
  }
}