
import { ElementRef } from '@angular/core';
import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';
import { FirebaseService } from 'src/app/service/firebase.service';
import { battleRanking } from '../../../../../shared/src/prizes';
import { Users, F } from '../../../../../shared/src/server-types';

declare var window: any;

@Component({
  selector: 'app-page-trainer',
  templateUrl: './page-trainer.component.html',
  styleUrls: ['./page-trainer.component.css']
})
export class PageTrainerComponent implements OnInit, OnDestroy {
  @ViewChild('dforbes') dialogForbes?: ElementRef
  forbes: string[] = []
  user?: Users.Doc
  settings: Record<string, any> = {}
  localSettings: Record<string, any> = {}
  exec = {
    getForbes: false,
    closeAccount: false,
    clearFcm: false,
    requestHistory: false,
  }
  firebaseListener: any

  constructor(
    private firebase: FirebaseService,
    private snackbar: MatSnackBar,
  ) { }

  get battleBoxRecord() {
    if (!this.user || !this.user.battleBoxRecord) return undefined
    return `${this.user.battleBoxRecord[1]}-${this.user.battleBoxRecord[2]}` +
      `-${this.user.battleBoxRecord[3]}`
  }

  get battleStadiumRecord() {
    if (!this.user || !this.user.battleStadiumRecord) return undefined
    return `${this.user.battleStadiumRecord[1]}-${this.user.battleStadiumRecord[2]}` +
      `-${this.user.battleStadiumRecord[3]}`
  }

  get battleLevel() {
    if (!this.user || !this.user.battleStadiumRecord) return 0
    return battleRanking(this.user.battleStadiumRecord[1])
  }

  get raidRecord() {
    if (!this.user || !this.user.raidRecord) return undefined
    return `${this.user.raidRecord[1]}-${this.user.raidRecord[2]}` +
      `-${this.user.raidRecord[3]}`
  }

  get docSize() {
    return Math.ceil(JSON.stringify(this.user || {}).length / 1024)
  }

  get docPercent() {
    if (!this.user) return '??'
    return Math.ceil(this.docSize / 1024 * 100)
  }

  ngOnInit(): void {
    this.firebaseListener = this.firebase.subscribeUser(user => {
      if (user) {
        this.user = user
        console.debug(user.settings)
        this.settings = user.settings || {}
        this.updateTheme()
        // TODO: Get localSettings too
      }
    })
  }

  ngOnDestroy() {
    this.firebaseListener?.unsubscribe()
  }

  async closeAccount() {
    this.exec.closeAccount = true
    window.requestAnimationFrame(async () => {
      if (confirm('Delete your account? This cannot be reverted.')) {
        if (confirm('Are you really sure you want to delete your account?')) {
          try {
            await this.firebase.exec('npc')
            window.location.href = 'https://pokemon.com'
          } catch (e: any) {
            this.snackbar.open(e.message, '', {
              duration: 5000,
            })
          }
        }
      }
    })
  }

  async getForbes() {
    this.exec.getForbes = true
    window.requestAnimationFrame(async () => {
      this.dialogForbes!.nativeElement.showModal()
      const data = await this.firebase.dbGet(['test', 'forbes'])
      const {peeps} = data!
      this.forbes = peeps.map((p: any) => p.ldap)
      this.exec.getForbes = false
    })
  }

  async updateSetting(key: string) {
    window.requestAnimationFrame(async () => {
      try {
        await this.firebase.exec<F.Settings.Req, F.Settings.Res>('settings', {
          [key]: this.settings![key] ?? false
        })
        this.snackbar.open('Your setting was updated', '', {
          duration: 3000,
        })
        if (key === 'theme') {
          this.updateTheme()
        }
      } catch (e: any) {
        this.snackbar.open(e.message, '', {
          duration: 5000,
        })
      }
    })
  }

  updateLocalSetting(key: string) {
    window.requestAnimationFrame(async () => {
      try {
        localStorage.setItem(`localSetting_${key}`, this.localSettings![key] ?? false)
      } catch (e: any) {
        this.snackbar.open(e.message, '', {
          duration: 5000,
        })
      }
    })
  }

  async clearFcm() {
    try {
      this.exec.clearFcm = true
      await this.firebase.exec<F.FcmManage.Req, F.FcmManage.Res>('fcm_manage', {
        action: 'CLEAR'
      })
    } catch (e) {
      this.snackbar.open(e.message, '', {duration: 5000})
    } finally {
      this.exec.clearFcm = false
    }
  }

  async requestHistory() {
    try {
      this.exec.requestHistory = true
      // Data is deposited solely in DevTools Network tab.
      // This is a temporary output.
      const res = await this.firebase.exec<F.UserHistory.Req, F.UserHistory.Res>('user_history', {})
      this.download(JSON.stringify(res.data))
    } catch (e) {
      this.snackbar.open(e.message, '', {duration: 5000})
    } finally {
      this.exec.requestHistory = false
    }
  }

  download(data: string) {
    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(data))
    element.setAttribute('download', `${this.user!.ldap}.json`)
  
    element.style.display = 'none'
    document.body.appendChild(element)
  
    element.click()
  
    document.body.removeChild(element)
  }

  updateTheme() {
    if (this.settings!.theme === 'dark') {
      localStorage.setItem('darktheme', 'true')
      window.setDarkMode(true)
    } else  if (this.settings!.theme === 'light') {
      localStorage.setItem('darktheme', 'false')
      window.setDarkMode(false)
    } else {
      localStorage.setItem('darktheme', 'false')
      const dark = window.matchMedia('(prefers-color-scheme: dark)').matches
      window.setDarkMode(dark)
    }
  }

  registerProtocolHandlers() {
    navigator.registerProtocolHandler('web+raid', '/raids?%s')
    navigator.registerProtocolHandler('web+trade', '/trade?%s')
    navigator.registerProtocolHandler('web+voyage', '/multiplayer/voyages?%s')
  }

  close() {
    this.dialogForbes!.nativeElement.close()
  }
}
