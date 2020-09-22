import {Spacetime} from 'spacetime'

export const timeOfDay = (localDate: Spacetime) => {
  if (localDate.hour() > 6 && localDate.hour() <= 18) {
    return 'Day'
  }
  return 'Night'
}

export const isDusk = (localDate: Spacetime) => {
  return localDate.hour() === 19 // 7pm
}
