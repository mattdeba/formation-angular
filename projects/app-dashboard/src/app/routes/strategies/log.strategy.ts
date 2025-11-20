import { Injectable } from "@angular/core";
import { RouterEventStrategy } from "../manager/router-event-strategy.interface";


@Injectable()
export class LogStrategy implements RouterEventStrategy {

  // Optionnel — permet au provider factory de l’appeler sans erreur
  configure(): this {
    // aucune configuration requise
    return this;
  }

  matches(event: any): boolean {
    return true; // log tout
  }

  execute(event: any) {
    // console.log('[Router Event]', event);
  }
}
