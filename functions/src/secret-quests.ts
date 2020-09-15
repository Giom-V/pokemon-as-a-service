import {OptCapt, PokemonQuestArgs} from './dowsing-machine.utils'
import * as P from './type-pokemon'

const oneWeekAgo = new Date(new Date().getTime() - 1000 * 60 * 60 * 24 * 7).getTime()

export async function captureRegice(quest: PokemonQuestArgs): Promise<OptCapt | void> {
  const {userJoinedDate, currentBadges, items, location} = quest
  if (userJoinedDate > oneWeekAgo) {
    return {
      html: `You feel a powerful force around you. It doesn't seem to think you're worthy.`
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Relicanth))) {
    return {
      html: 'There are rumors of an ancient fish that has not actually gone extinct.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Wailord))) {
    return {
      html: 'There seems to be something hidden under the water that only the largest Pokemon can reach.'
    }
  }
  if (!items['tm-Dive'] || items['tm-Dive'] <= 0) {
    return {
      html: 'You can tell there is an ancient temple at the bottom of the sea. Your Pokemon will need to learn a way to reach it.'
    }
  }
  if (!items['tm-Dig'] || items['tm-Dig'] <= 0) {
    return {
      html: 'You have reached the top of the temple, but you will need a way to burrow into it.'
    }
  }
  if (location && !location.regice && location.forecast === 'Snow') {
    return {
      html: 'You feel an earthquake around you as the snow quietly falls. Nothing seems to happen after that. The temple is empty.'
    }
  } else if (location && !location.regice) {
    return {
      html: 'You feel an earthquake around you. Nothing seems to happen after that.'
    }
  } else if (!location) {
    return {
      html: 'You feel an earthquake around you. Nothing seems to happen after that.'
    }
  }
  return new Promise((res, rej) => {
    setTimeout(() => {
      // Wait a long time
      res()
    }, 45 * 1000)
  })
}

export function captureRegirock(quest: PokemonQuestArgs): OptCapt | void {
  const {userJoinedDate, currentBadges, items, location} = quest
  if (userJoinedDate > oneWeekAgo) {
    return {
      html: `You feel a powerful force around you. It doesn't seem to think you're worthy.`
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Relicanth))) {
    return {
      html: 'There are rumors of an ancient fish that has not actually gone extinct.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Wailord))) {
    return {
      html: 'There seems to be something hidden under the water that only the largest Pokemon can reach.'
    }
  }
  if (!items['tm-Dive'] || items['tm-Dive'] <= 0) {
    return {
      html: 'You can tell there is an ancient temple at the bottom of the sea. Your Pokemon will need to learn a way to reach it.'
    }
  }
  if (!items['tm-Dig'] || items['tm-Dig'] <= 0) {
    return {
      html: 'You have reached the top of the temple, but you will need a way to burrow into it.'
    }
  }
  if (location && !location.regirock && location.forecast === 'Sandstorm') {
    return {
      html: 'You feel an earthquake around you as the sand blows past. Nothing seems to happen after that. The temple is empty.'
    }
  } else if (location && !location.regirock) {
    return {
      html: 'You feel an earthquake around you. Nothing seems to happen after that.'
    }
  } else if (!location) {
    return {
      html: 'You feel an earthquake around you. Nothing seems to happen after that.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Machamp))) {
    return {
      html: 'The wall has an inscription: Be sure to use your strength.'
    }
  }
}

export function captureRegisteel(quest: PokemonQuestArgs): OptCapt | void {
  const {userJoinedDate, currentBadges, items, location} = quest
  if (userJoinedDate > oneWeekAgo) {
    return {
      html: `You feel a powerful force around you. It doesn't seem to think you're worthy.`
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Relicanth))) {
    return {
      html: 'There are rumors of an ancient fish that has not actually gone extinct.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Wailord))) {
    return {
      html: 'There seems to be something hidden under the water that only the largest Pokemon can reach.'
    }
  }
  if (!items['tm-Dive'] || items['tm-Dive'] <= 0) {
    return {
      html: 'You can tell there is an ancient temple at the bottom of the sea. Your Pokemon will need to learn a way to reach it.'
    }
  }
  if (!items['tm-Dig'] || items['tm-Dig'] <= 0) {
    return {
      html: 'You have reached the top of the temple, but you will need a way to burrow into it.'
    }
  }
  if (location && !location.registeel && location.forecast === 'Thunderstorm') {
    return {
      html: 'You feel an earthquake around you as the storm cracks and wails. Nothing seems to happen after that. The temple is empty.'
    }
  } else if (location && !location.registeel) {
    return {
      html: 'You feel an earthquake around you. Nothing seems to happen after that.'
    }
  } else if (!location) {
    return {
      html: 'You feel an earthquake around you. Nothing seems to happen after that.'
    }
  }
  if (!items['tm-Fly'] || items['tm-Fly'] <= 0) {
    return {
      html: 'An inscription is on the wall: The sky will one day clear, then you can aim to the sky.'
    }
  }
}

import {BLUE_ORB, RED_ORB} from './quests'
import { Badge } from './badge'

export function captureGroudon(quest: PokemonQuestArgs): OptCapt | void {
  const {userJoinedDate, currentBadges, location, hiddenItemsFound} = quest
  if (userJoinedDate > oneWeekAgo) {
    return {
      html: `You feel a powerful force around you. It doesn't seem to think you're worthy.`
    }
  }
  if (location.forecast !== 'Sandstorm' && location.forecast !== 'Heat Wave') {
    return {
      html: 'The weather is fairly mild. There is nothing to report.'
    }
  }
  if (!hiddenItemsFound.includes(RED_ORB)) {
    return {
      html: 'You have found a large volcanic cavern. The entrance seems to be sealed.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Camerupt))) {
    return {
      html: 'The environment is dry and warm. Quadruped Pokemon are grazing nearby.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Wynaut))) {
    return {
      html: 'The environment is dry and warm. You feel relaxed. It would be a good place to hatch an egg.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Castform_Sunny)) {
    return {
      html: 'The environment is dry and warm. It may cause a Pokemon to change its form.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Shiftry))) {
    return {
      html: 'The environment is dry and warm. It may help a forest guardian grow.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Mawile))) {
    return {
      html: 'The environment is dry and warm. There seems to be a scary Pokemon near the entrance of the cave. It has two heads?!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Solrock))) {
    return {
      html: 'The environment is very sunny. It reminds you of a certain Pokemon.'
    }
  }
}

export function captureKyogre(quest: PokemonQuestArgs): OptCapt | void {
  const {userJoinedDate, currentBadges, hiddenItemsFound, location} = quest
  if (userJoinedDate > oneWeekAgo) {
    return {
      html: `You feel a powerful force around you. It doesn't seem to think you're worthy.`
    }
  }
  if (location.forecast !== 'Rain' && location.forecast !== 'Thunderstorm') {
    return {
      html: 'The weather is fairly warm. There is nothing of note.'
    }
  }
  if (!hiddenItemsFound.includes(BLUE_ORB)) {
    return {
      html: 'You have found a large underwater cavern. The entrance seems to be blocked.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Sharpedo))) {
    return {
      html: 'The environment is wet and cool. Razor-toothed Pokemon are lurking nearby.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Wynaut))) {
    return {
      html: 'The environment is wet and cool. You feel one with the sea. It would be a nice spot to hatch an egg.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Castform_Rainy))) {
    return {
      html: 'The environment is wet and cool. It may cause a Pokemon to change its form.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Ludicolo))) {
    return {
      html: 'The environment is wet and cool. It may help certain water plants to grow.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Sableye))) {
    return {
      html: 'The environment is wet and cool. There seems to be an unusual Pokemon near the entrance of the cave. It is guarding the treasure on its body.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Lunatone))) {
    return {
      html: 'The light of the moon reflects on the water. It reminds you of a certain Pokemon.'
    }
  }
}

export function captureRayquaza(quest: PokemonQuestArgs): OptCapt | void {
  const {userJoinedDate, currentBadges, hiddenItemsFound, location} = quest
  if (userJoinedDate > oneWeekAgo) {
    return {
      html: `You feel a powerful force around you. It doesn't seem to think you're worthy.`
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Ludicolo))) {
    return {
      html: 'Professor Birch has said Pokemon can be found in many weather conditions, even in the rain!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Manectric))) {
    return {
      html: 'Professor Birch has said Pokemon can be found in many weather conditions, even in a thunderstorm!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Torkoal))) {
    return {
      html: 'Professor Birch has said Pokemon can be found in many weather conditions, even in the bright sun!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Glalie)) {
    return {
      html: 'Professor Birch has said Pokemon can be found in many weather conditions, even in the snow!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Flygon)) {
    return {
      html: 'Professor Birch has said Pokemon can be found in many weather conditions, even in a sandstorm!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Altaria)) {
    return {
      html: 'Professor Birch has said Pokemon can be found in many weather conditions, even in the fog!'
    }
  }
  if (location.forecast !== 'Fog' && location.forecast !== 'Cloudy') {
    return {
      html: 'The weather is clear, without a cloud in the sky. It is a quiet day.'
    }
  }
  if (!hiddenItemsFound.includes(RED_ORB)) {
    return {
      html: 'In the distance you see a large volcanic cave.'
    }
  }
  if (!hiddenItemsFound.includes(BLUE_ORB)) {
    return {
      html: 'In the distance you see a cavern underwater.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Sceptile))) {
    return {
      html: 'You see old logs blocking the entrance to a large pillar in the sky. It seems like they could be cut by a blade made of leaves.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Blaziken))) {
    return {
      html: 'You see old logs blocking the entrance to a large pillar in the sky. It seems like they could be crushed by a blazing kick.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Swampert))) {
    return {
      html: 'You see old logs blocking the entrance to a large pillar in the sky. It seems like they could be washed out to sea with some muddy water.'
    }
  }
}

export function captureJirachi(quest: PokemonQuestArgs): OptCapt | void {
  const {userJoinedDate, researchCompleted, currentBadges} = quest
  if (userJoinedDate > oneWeekAgo) {
    return {
      html: `You feel a powerful force around you. It doesn't seem to think you're worthy.`
    }
  }
  if (!researchCompleted || researchCompleted < 4) {
    return {
      html: 'Professor Birch has a secret task, but wants to get to know you better first.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Milotic)) {
    return {
      html: 'Professor Birch has spoken at length about the most beautiful Pokemon in the world.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Gorebyss)) {
    return {
      html: 'Professor Birch has said a scale at the bottom of the sea may make a certain Pokemon evolve!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Pelipper)) {
    return {
      html: 'People all over the world like to make wishes, even at the beach!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Aggron)) {
    return {
      html: 'People all over the world like to make wishes, even in the mountains!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Tropius)) {
    return {
      html: 'People all over the world like to make wishes, even in tropical climates!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Mightyena)) {
    return {
      html: 'People all over the world like to make wishes, even in rural areas!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Cacturne)) {
    return {
      html: 'People all over the world like to make wishes, even in the desert!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Roselia)) {
    return {
      html: 'People all over the world like to make wishes, even in grassy lands!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Breloom)) {
    return {
      html: 'People all over the world like to make wishes, even in the forest!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Swalot)) {
    return {
      html: 'People all over the world like to make wishes, even in cities!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Slaking)) {
    return {
      html: 'People all over the world like to make wishes, even in the rainforest!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Wailord)) {
    return {
      html: 'People all over the world like to make wishes, even alongside the ocean!'
    }
  }
  if (!currentBadges.includes(P.Rayquaza)) {
    return {
      html: 'Professor Birch has said spoken about a Pokemon at the top of a large pillar in the sky!'
    }
  }
}

export function captureDeoxys(quest: PokemonQuestArgs): OptCapt | void {
  const {userJoinedDate, currentBadges, raidRecord} = quest
  if (userJoinedDate > oneWeekAgo) {
    return {
      html: `You feel a powerful force around you. It doesn't seem to think you're worthy.`
    }
  }
  if (!raidRecord || raidRecord[1] < 4) {
    return {
      html: 'Professor Birch has a secret task, but wants to ensure you can handle the challenge.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Lunatone)) {
    return {
      html: 'Astronomers have looked up at the moon in wonder for centuries.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, P.Solrock)) {
    return {
      html: 'Astronomers have long looked at the many stars in the sky in wonder. They are billions of suns.'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Huntail))) {
    return {
      html: 'Professor Birch has said a tooth at the bottom of the sea may make a certain Pokemon evolve!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Ninjask))) {
    return {
      html: 'Sightings of meteorites have been reported all over the world, even in North America!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Plusle))) {
    return {
      html: 'Sightings of meteorites have been reported all over the world, even in South America!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Volbeat))) {
    return {
      html: 'Sightings of meteorites have been reported all over the world, even in Northern Europe!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Crawdaunt))) {
    return {
      html: 'Sightings of meteorites have been reported all over the world, even in the Mediterranean!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Camerupt))) {
    return {
      html: 'Sightings of meteorites have been reported all over the world, even in Africa and the Middle East!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Medicham))) {
    return {
      html: 'Sightings of meteorites have been reported all over the world, even in Asia!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Nosepass))) {
    return {
      html: 'Sightings of meteorites have been reported all over the world, even in the Pacific Islands!'
    }
  }
  if (!Badge.containsExactSpecies(currentBadges, (P.Kangaskhan))) {
    return {
      html: 'Sightings of meteorites have been reported all over the world, even in Australia and New Zealand!'
    }
  }
  if (!currentBadges.includes(P.Rayquaza)) {
    return {
      html: 'Professor Birch has said spoken about a Pokemon at the top of a large pillar in the sky!'
    }
  }
}
