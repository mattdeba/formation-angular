import { computed, Signal } from "@angular/core";
import { RootDTO } from "./root.dto";
import { ProcessResponse } from "./process-reponse.interface";

/**
 * Interface représentant un service réactif exposant une collection de DTOs.
 * 
 * @template DTO Type du Data Transfer Object géré par le service.
 */
export interface ReactiveService<DTO extends RootDTO> {

  /**
   * Collection réactive en lecture seule.
   * 
   * Cette propriété expose la collection actuelle de DTOs via un `computed`, 
   * permettant une réactivité automatique dans les composants Angular.
   * 
   * @readonly
   */
  readonly collection: Signal<DTO[]>;

  /**
   * Mutateur pour la collection.
   * 
   * Cette méthode permet de modifier la collection de DTOs. Elle peut accepter 
   * soit un seul DTO, soit un tableau de DTOs. Retourne un objet `ProcessResponse` 
   * indiquant le résultat de l'opération.
   * 
   * @param value Un DTO ou un tableau de DTOs à ajouter ou mettre à jour dans la collection.
   * @returns Un `ProcessResponse` contenant les DTOs traités.
   */
  mutate(value: DTO | DTO[]): ProcessResponse<DTO | DTO[]>;

  /**
   * Supprime un élément de la collection par son identifiant.
   * 
   * @param value DTO à supprimer de la collection.
   * @returns Un `ProcessResponse` contenant la collection après suppression.
   */
  remove(value: DTO): ProcessResponse<DTO[]>;

  /**
   * Recherche un élément dans la collection selon un prédicat fourni.
   * 
   * @param predicate Fonction de filtrage pour trouver un élément.
   * @returns Le premier élément correspondant ou `undefined` si aucun trouvé.
   */
  find(predicate: (item: DTO) => boolean): DTO | undefined;

  /**
   * Permet d'exécuter une action de manière différée.
   * 
   * Utile pour reporter certaines opérations après le cycle de construction
   * ou pour lancer des effets asynchrones.
   * 
   * @param callback Fonction à exécuter.
   * @param delayMS Délai en millisecondes (optionnel, par défaut 0).
   */
  defer(callback: () => void, delayMS?: number): void;
}
