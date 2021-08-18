import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import {
  dialogflow,
  Contexts,
  DialogflowConversation,
  HtmlResponse,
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
    conv.ask(`Welcome back, ${payload!.name}, to the world of Pokémon.`)
    conv.ask(new HtmlResponse({
      url: 'https://pokemon-of-the-week.firebaseapp.com',
      data: {
        googleSigninToken: conv.user.profile.token
      }
    }))
    conv.data.welcomeBack = true
    return
  }

  conv.ask(`Welcome, new adventurer, to the world of Pokémon. Before we begin, ` +
    `do you want to sign in?`)
  conv.ask(new Suggestions('Sign in'))
})

app.intent('signin', (conv) => {
  conv.ask(new SignIn('To get your account details'))
})

app.intent('post signin', (conv: Conv, params, signin: any) => {
  if (signin.status === 'OK' && !conv.data.welcomeBack) {
    const payload = conv.user.profile.payload
    conv.ask(`Welcome back, ${payload!.name}, to the world of Pokémon. What do you want to do first?`)
    conv.ask(new HtmlResponse({
      url: 'https://pokemon-of-the-week.firebaseapp.com',
      data: {
        googleSigninToken: conv.user.profile.token
      }
    }))
  } else if (signin.status === 'OK' && conv.data.welcomeBack) {
    // We previously sent the URL
    conv.ask(`What do you want to do first?`)
    conv.ask(new HtmlResponse({
      data: {
        googleSigninToken: conv.user.profile.token
      }
    }))
  } else {
    conv.close('Sorry, you were unable to log in')
  }
})

app.intent('open page', (conv: Conv, {page}: {page: string}) => {
  conv.ask('Opening that page. What do you want to do?')
  conv.ask(new HtmlResponse({
    data: {
      page
    }
  }))
})

app.intent('select pokemon', (conv: Conv, {pkmn}: {pkmn: string}) => {
  conv.ask(`Selecting ${pkmn}. What do you want to do?`)
  conv.ask(new HtmlResponse({
    data: {
      pkmn
    }
  }))
})

app.intent('draw lottery ticket', (conv: Conv) => {
  conv.ask('Drawing lottery ticket')
  conv.ask(new HtmlResponse({
    data: {
      action: 'lottery'
    }
  }))
})

app.intent('capture', (conv: Conv, {pokeball}: {pokeball: string}) => {
  conv.ask('Throwing')
  conv.ask(new HtmlResponse({
    data: {
      pokeball
    }
  }))
})

exports.fulfillment = functions.https.onRequest(app)
