import { ElementRef } from '@angular/core';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FirebaseService } from 'src/app/service/firebase.service';
import {Badge} from '../../../../../shared/src/badge3'
import { PokemonId } from '../../../../../shared/src/pokemon/types';

@Component({
  selector: 'app-page-bank',
  templateUrl: './page-bank.component.html',
  styleUrls: ['./page-bank.component.css']
})
export class PageBankComponent implements OnInit {
  @ViewChild('badge') badge?: ElementRef<HTMLInputElement>
  @ViewChild('dialog') dialog?: ElementRef
  @ViewChild('operations') operations?: ElementRef<HTMLTextAreaElement>
  converterText: string = ''
  notices: string[] = []
  pokemon: [PokemonId, number][] = []
  exec = {
    list: false,
    withdraw: false,
    deposit: false,
  }

  constructor(private firebase: FirebaseService) { }

  ngOnInit(): void {
  }

  badgeOldNew() {
    const orig = this.badge!.nativeElement.value
    const next = Badge.fromLegacy(orig)
    this.converterText = next.toString()
  }

  badgeNewOld() {
    const orig = this.badge!.nativeElement.value
    const next = new Badge(orig)
    this.converterText = `${next.toLegacyString()}  (${next.toLabel()})`
  }

  badgeParse() {
    const orig = this.badge!.nativeElement.value
    const next = new Badge(orig)
    this.converterText = JSON.stringify(next)
  }

  async list() {
    this.dialog!.nativeElement.showModal()
    this.exec.list = true
    window.requestAnimationFrame(async () => {
      const res = await this.firebase.exec('bank_list', {})
      const {pokemon, notices} = res.data
      this.notices = notices
      this.pokemon = Object.entries(pokemon) as [PokemonId, number][]
      this.exec.list = false
    })
  }

  close() {
    this.dialog!.nativeElement.close()
  }

  async deposit() {
    this.dialog!.nativeElement.showModal()
    this.exec.deposit = true
    window.requestAnimationFrame(async () => {
      const operations = JSON.parse(this.operations!.nativeElement.value)
      const res = await this.firebase.exec('bank_deposit', { operations })
      const {notices} = res.data
      this.notices = notices
      this.pokemon = []
      this.exec.deposit = false
    })
  }

  async withdraw() {
    this.dialog!.nativeElement.showModal()
    this.exec.withdraw = true
    window.requestAnimationFrame(async () => {
      const operations = JSON.parse(this.operations!.nativeElement.value)
      const res = await this.firebase.exec('bank_withdraw', { operations })
      const {notices} = res.data
      this.notices = notices
      this.pokemon = []
      this.exec.withdraw = false
    })
  }
}
