import { InjectionToken } from '@angular/core';
import { RouterEventStrategy } from './router-event-strategy.interface';

export const ROUTER_EVENT_STRATEGIES = new InjectionToken<RouterEventStrategy[]>(
  'ROUTER_EVENT_STRATEGIES'
);