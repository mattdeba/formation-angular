import { NavigationEnd, Router } from '@angular/router';
import { Injectable, inject } from '@angular/core';
import { RouterEventStrategy } from '../manager/router-event-strategy.interface';


@Injectable()
export class RedirectStrategy implements RouterEventStrategy {

  private router = inject(Router);

  // Options internes assignées par configure()
  private fromRoute!: string;
  private toRoute!: string;

  /**
   * Configure la stratégie via une factory provider,
   * sans interférer avec Angular DI.
   */
  configure(options: { from: string; to: string }): this {
    this.fromRoute = options.from;
    this.toRoute = options.to;
    return this;
  }

  matches(event: any): boolean {
    return (
      event instanceof NavigationEnd &&
      event.urlAfterRedirects === this.fromRoute
    );
  }

  execute(event: NavigationEnd) {
    this.router.navigate([this.toRoute]);
  }
}
