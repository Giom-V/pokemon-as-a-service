import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  sessionErrors: any[] = []

  constructor() { }

  bind(window: any) {
    this.sessionErrors = []
    const _error = window.console.error
    window.console.error = function(...args: any) {
      this.sessionErrors.push(args)
      _error.apply(this, args)
    }.bind(this)

    window.addEventListener('error', e => {
      this.sessionErrors.push(e)
    })
  }

  generateReport() {
    return this.sessionErrors.join('\n')
  }
}
