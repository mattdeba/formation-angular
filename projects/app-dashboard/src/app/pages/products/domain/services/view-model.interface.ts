import { Signal } from "@angular/core";

/**
 * Interface générique pour un ViewModel réactif.
 * 
 * @template State - forme de l'état exposé, avec des Signals
 * @template Event - type des événements autorisés pour `trigger`
 */
export interface ViewModel<
                  State extends { [K in keyof State]: Signal<any> }, 
                  Event extends { type: Uppercase<string>; payload: any }
                  > {
  /**
   * État exposé à la vue via des Signals
   */
  state: State;

  /**
   * Méthode pour remonter un événement venant de la vue
   */
  trigger(event: Event): void;
}
