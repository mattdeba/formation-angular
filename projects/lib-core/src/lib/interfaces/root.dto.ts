import { UniqueId } from "../semantics";
/**
 * Interface de base pour tous les DTO (Data Transfer Objects) de l'application.
 *
 * Fournit une propriété standard `id` pour identifier de manière unique chaque entité.
 * Les interfaces DTO héritant de `RootDTO` doivent inclure cette propriété pour assurer
 * l'unicité et la traçabilité des objets manipulés côté client et côté serveur.
 *
 * ## Propriétés
 * - `id: UniqueId` : Identifiant unique de l'entité.  
 *
 * ## Exemple d'utilisation
 * ```ts
 * interface UserDTO extends RootDTO {
 *   name: string;
 *   email: string;
 * }
 *
 * const user: UserDTO = {
 *   id: UNIQUE_GENERATION,
 *   name: "Alice",
 *   email: "alice@example.com"
 * };
 * ```
 */
export interface RootDTO{
    id:UniqueId
}