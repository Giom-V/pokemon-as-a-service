import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import {
  dialogflow,
  Contexts,
  DialogflowConversation,
  ImmersiveResponse,
  SignIn,
  Suggestions,
} from 'actions-on-google'

const CLIENT_ID = '911249646526-cjr11lm64nj7uu62f6oh64lct7m4fbna.apps.googleusercontent.com'
const app = dialogflow({
  debug: true,
  clientId: CLIENT_ID
})

interface PokemonSession {
  welcomeBack: boolean
}

interface Conv extends DialogflowConversation<PokemonSession, {}, Contexts> {}

app.intent('Default Welcome Intent', (conv: Conv) => {
  if (conv.user.profile.token) {
    const payload = conv.user.profile.payload
    conv.ask(`Welcome back, ${payload.name}, to the world of Pokemon.`)
    conv.ask(new ImmersiveResponse({
      url: 'https://pokemon-of-the-week.firebaseapp.com',
      state: {
        googleSigninToken: conv.user.profile.token
      }
    }))
    conv.data.welcomeBack = true
    return
  }

  conv.ask(`Welcome, new adventurer, to the world of Pokemon. Before we begin, ` +
    `do you want to sign in?`)
  conv.ask(new Suggestions('Sign in'))
})

app.intent('signin', (conv) => {
  conv.ask(new SignIn('To get your account details'))
})

app.intent('post signin', (conv: Conv, params, signin: any) => {
  if (signin.status === 'OK' && !conv.data.welcomeBack) {
    const payload = conv.user.profile.payload
    conv.ask(`Welcome back, ${payload.name}, to the world of Pokemon. What do you want to do first?`)
    conv.ask(new ImmersiveResponse({
      url: 'https://pokemon-of-the-week.firebaseapp.com',
      state: {
        googleSigninToken: conv.user.profile.token
      }
    }))
  } else if (signin.status === 'OK' && conv.data.welcomeBack) {
    // We previously sent the URL
    conv.ask(`What do you want to do first?`)
    conv.ask(new ImmersiveResponse({
      state: {
        googleSigninToken: conv.user.profile.token
      }
    }))
  } else {
    conv.close('Sorry, you were unable to log in')
  }
})

app.intent('open page', (conv: Conv, {page}: {page: string}) => {
  conv.ask('Opening that page. What do you want to do?')
  conv.ask(new ImmersiveResponse({
    state: {
      page
    }
  }))
})

app.intent('select pokemon', (conv: Conv, {pkmn}: {pkmn: string}) => {
  conv.ask(`Selecting ${pkmn}. What do you want to do?`)
  conv.ask(new ImmersiveResponse({
    state: {
      pkmn
    }
  }))
})

app.intent('draw lottery ticket', (conv: Conv) => {
  conv.ask('Drawing lottery ticket')
  conv.ask(new ImmersiveResponse({
    state: {
      action: 'lottery'
    }
  }))
})

app.intent('capture', (conv: Conv, {pokeball}: {pokeball: string}) => {
  conv.ask('Throwing')
  conv.ask(new ImmersiveResponse({
    state: {
      pokeball
    }
  }))
})

exports.fulfillment = functions.https.onRequest(app)
