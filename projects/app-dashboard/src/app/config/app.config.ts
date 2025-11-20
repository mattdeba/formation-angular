import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { DEFAULT_REST_SERVICE, REST_ENDPOINT, RestService } from '@dev/lib-core'

import { routes } from '../routes/app.routes';
import { HTTP_INTERCEPTORS, provideHttpClient } from '@angular/common/http';
import { RedirectStrategy } from '../routes/strategies/redirect.strategy';
import { LogStrategy } from '../routes/strategies/log.strategy';
import { ROUTER_EVENT_STRATEGIES } from '../routes/manager/router-event-strategy.token';


export const appConfig: ApplicationConfig = {
  providers: [
    {
      provide: ROUTER_EVENT_STRATEGIES,
      useFactory: () => new LogStrategy().configure(),
      multi: true
    },
/*     {
      provide: ROUTER_EVENT_STRATEGIES,
      useFactory: () => new RedirectStrategy().configure({ from: '/home', to: '/product' }),
      multi: true
    },
    {
      provide: ROUTER_EVENT_STRATEGIES,
      useFactory: () => new RedirectStrategy().configure({ from: '/product', to: '/home' }),
      multi: true
    }, */
    { provide: DEFAULT_REST_SERVICE, useClass: RestService },
    { provide: REST_ENDPOINT, useValue: 'http://localhost:5050' },
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient()
  ]
};

