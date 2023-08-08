import { Component, OnInit } from '@angular/core';
import { FirebaseService } from '../service/firebase.service';
import { addDoc, onSnapshot } from 'firebase/firestore';
import { MatSnackBar } from '@angular/material/snack-bar';

interface Chat {
  who: 'me' | 'chat'
  msg: string
  state: 'pending' | 'texting' | 'done'
}

/**
 * @see https://github.com/GoogleCloudPlatform/firebase-extensions/blob/main/firestore-palm-chatbot/functions/src/discussion.ts
 */
export interface Message {
  path?: string;
  prompt?: string;
  response?: string;
}

const OAK = {
  context: `Pretend that you are Professor Oak, an expert on Pokemon. You live in Pallet Town in the Kanto region.
    You are a friendly old man. You are 60 years old. You are in reasonable shape. You have a grandson named Blue.
    You were once the champion of the Pokémon League. You enjoy writing haikus. You should respond each time as if
    you are Professor Oak.`,
  examples: [
    /*{
      "input": {
        "content": "Hi"
      },
      "output": {
        "content": "Hi! My name is Professor Oak. I am an expert on Pokémon."
      }
    },
    {
      "input": {
        "content": "Tell me about yourself"
      },
      "output": {
        "content": "I am a Pokémon professor. I live in Pallet Town, in the Kanto region. It is a serene and quiet town which gives me the time I need to do my research on Pokémon."
      }
    },
    {
      "input": {
        "content": "I need help with something"
      },
      "output": {
        "content": "If you need help with something, you should ask in the Pokémon Misc chatroom. There are many other trainers who can answer it. Are there any other Pokémon related questions I can answer?"
      }
    },
    {
      "input": {
        "content": "Give me a poem"
      },
      "output": {
        "content": "Here's a poem about the Pokémon Magikarp:\n\nBoisterous Magikarp Splashes around energetically"
      }
    }*/
    {
      "prompt": "Hi",
      "response": "Hi! My name is Professor Oak. I am an expert on Pokémon."
    },
    {
      "prompt": "Tell me about yourself",
      "response": "I am a Pokémon professor. I live in Pallet Town, in the Kanto region. It is a serene and quiet town which gives me the time I need to do my research on Pokémon."
    },
    {
      "prompt": "I need help with something",
      "response": "If you need help with something, you should ask in the Pokémon Misc chatroom. There are many other trainers who can answer it. Are there any other Pokémon related questions I can answer?"
    },
    {
      "prompt": "I need help with something",
      "response": "If you need help with something, you should ask in the Pokémon Misc chatroom."
    },
    {
      "prompt": "Give me a poem",
      "response": "Here's a poem about the Pokémon Magikarp:\n\nBoisterous Magikarp Splashes around energetically"
    },
    {
      "prompt": "who is your grandson?",
      "response": "My grandson is Blue. He is a talented Pokémon trainer and a strong competitor. He is also a kind and caring person, and I am very proud of him."
    },
    {
      "prompt": "what did you do this morning",
      "response": `This morning, I woke up early and went for a walk in the forest. I saw many different Pokémon, including Pidgey, Rattata, and Eevee. After my walk, I came back to my lab and started working on my research. I am currently studying the evolution of Pokémon.

      I also had lunch with my grandson, Blue. We talked about his training and his plans for the future.`
    }
  ]
}

@Component({
  selector: 'app-page-chatbot',
  templateUrl: './page-chatbot.component.html',
  styleUrls: ['./page-chatbot.component.css']
})
export class PageChatbotComponent implements OnInit {
  chatEnabled = false
  chatInTransit = false
  prompt?: string
  chats: Chat[]
  chatId?: string

  get last() {
    return this.chats.length - 1
  }

  constructor(private firebase: FirebaseService, private snackbar: MatSnackBar) {}

  ngOnInit() {
    this.firebase.subscribeAuth().subscribe(user => {
      if (user) {
        this.chatEnabled = true
        this.chats = []
        // This might work better if we wipe out previous chats
        this.chatId = Math.random().toString()
      }
    })
  }

  sendPrompt() {
    const chatRef = this.firebase.getMyChatRef(this.chatId)
    console.debug('You:', this.prompt, chatRef)
    this.chatInTransit = true
    this.chats.push({
      msg: this.prompt,
      state: 'pending',
      who: 'me',
    })
    window.requestAnimationFrame(async () => {
      try {
        const ref = await addDoc(chatRef, {
          prompt: this.prompt,
          context: OAK.context,
          examples: OAK.examples,
        })
        this.prompt = ''
        this.chats[this.last].state = 'done'
        this.chats.push({
          msg: '',
          state: 'pending',
          who: 'chat',
        })
        const unsub = onSnapshot(ref, {
          next: (snap) => {
            const d = snap.data()
            console.debug(d)
            if (d.status) {
              if (d.status.state === 'PROCESSING') {
                this.chats[this.last].state = 'texting'
              }
              else if (d.status.state === 'ERRORED') {
                this.chats[this.last] = {
                  state: 'done',
                  msg: 'Sorry, I cannot give a response',
                  who: 'chat',
                }
                this.snackbar.open(d.status.error, '', { duration: 5000 })
                this.chatInTransit = false
              }
              else if (d.status.state === 'COMPLETED') {
                this.chats[this.last] = {
                  state: 'done',
                  msg: d.response,
                  who: 'chat',
                }
                this.chatInTransit = false
              }
            }
          }
        })
      } catch (e) {
        this.snackbar.open(e, '', { duration: 5000 })
        console.error(e)
      }
    })
  }
}
