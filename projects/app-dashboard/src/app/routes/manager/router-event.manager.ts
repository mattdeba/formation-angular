import { Injectable, Inject, inject } from "@angular/core";
import { Router } from "@angular/router";
import { ROUTER_EVENT_STRATEGIES } from "./router-event-strategy.token";
import { RouterEventStrategy } from "./router-event-strategy.interface";


@Injectable({ providedIn: 'root' })
export class RouterEventManager {

    protected router = inject(Router)
    protected strategies: RouterEventStrategy[] = inject(ROUTER_EVENT_STRATEGIES)

    constructor() {
        console.log('Router Event Manager start')
        this.attachRouterListeners();
    }

    protected attachRouterListeners() {
        this.router.events.subscribe(event => {
            this.strategies
                .filter(strategy => strategy.matches(event))
                .forEach(strategy => strategy.execute(event));
        });
    }

    redirect(to: string, delayMs = 500, message = '') {
        // éventuellement une API utilitaire
    }
}
