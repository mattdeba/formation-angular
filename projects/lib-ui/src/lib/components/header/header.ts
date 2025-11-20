
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, HostBinding, HostListener, inject, NgZone, signal } from '@angular/core';

import {BehaviorSubject} from 'rxjs'

/**
 * This is a default Application Header
 * 
 * @see https://tsdoc.org/
 * 
 * @example
 * <ui-header>TITLE</ui-header>
 */
@Component({
  selector: 'ui-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "(window:keyup.a)": "doClick()",
    "[attr.title]": " time "

  }
})
export class Header {

  time = signal(Date.now());

  doClick() {
    // console.log('click')
  }

  constructor() {

    setInterval(() => {
      this.time.set(Date.now())
      // console.log( this.time() )
    }, 1000)

  }
}

export class HeaderRXJS {

  time = new BehaviorSubject(Date.now());

  doClick() {
    console.log('click')
  }

  constructor() {

    setInterval(() => {
      this.time.next(Date.now())
      console.log(this.time.value)
    }, 1000)

  }
}

export class HeaderCDR {

  cdr = inject(ChangeDetectorRef);
  time = Date.now();

  constructor() {
    this.cdr.detach()

    setInterval(() => {
      this.time = Date.now()
      console.log(this.time)
    }, 1000)

    setTimeout(() => this.cdr.reattach(), 5000)

  }
}

export class HeaderZone {

  ngZone = inject(NgZone);
  time = Date.now();

  constructor() {
    this.ngZone.runOutsideAngular(() => {

      setInterval(() => {
        this.time = Date.now()
        console.log(this.time)
      }, 1000)

    })

    setTimeout(() => this.ngZone.run(() => true), 5000)

  }
}

export class HeaderZoneFull {

  time = Date.now();

  // @HostListener('window:keyup.a')
  doClick() {
    console.log('click')
  }

  constructor() {
    setInterval(() => {
      this.time = Date.now()
      console.log(this.time)
    }, 1000)
  }
}