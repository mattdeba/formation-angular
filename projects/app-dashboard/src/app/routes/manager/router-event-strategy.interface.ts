
interface RedirectOptions {
  from: string;
  to: string;
}


export interface RouterEventStrategy {

  /**
   * Configure la stratégie.
   * Peut être ignorée pour les stratégies qui n'ont pas besoin d'options.
   * Retourne 'this' pour supporter le chaînage fluide.
   */
  configure(options: RedirectOptions): this;

  /**
   * Retourne TRUE si cette stratégie doit être exécutée
   * pour cet événement du Router.
   */
  matches(event: any): boolean;

  /**
   * Action exécutée lorsque matches() retourne TRUE.
   */
  execute(event: any): void;
}
