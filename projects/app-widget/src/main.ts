import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { ApplicationRef, inject } from '@angular/core';
import { createCustomElement } from '@angular/elements';


export function defineElements() {
  const appRef = inject(ApplicationRef);

  const element = createCustomElement(App, { injector: appRef.injector });
  customElements.define('lib-widget', element);
}
defineElements();

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
