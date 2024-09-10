import { ItemId } from '../../shared/src/items-list'

export const lotteryPrizesMap: {[matches: number]: ItemId[]} = {
  2: [
    'lureball',
    'heavyball',
    'moonball',
    'levelball',
    'fastball',
    'loveball',
    'friendball',
    'competitionball',
    'safariball',
  ],
  3: [
    'pearl',
    'nugget',
    'bigmushroom',
    'seaincense',
    'laxincense',
    'rockincense',
    'oddincense',
    'waveincense',
    'pureincense',
    'fullincense',
    'luckincense',
  ],
  4: [
    'thunderstone',
    'firestone',
    'waterstone',
    'moonstone',
    'leafstone',
    'sunstone',
    'duskstone',
    'shinystone',
  ],
  5: [
    'kingsrock',
    'metalcoat',
    'dragonscale',
    'upgrade',
    'rarecandy',
    'strangesouvenir',
  ],
  6: [
    // 'strangesouvenir',
    'masterball',
  ]
}
