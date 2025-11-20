import { Observable } from "rxjs";
import { RootDTO } from "./root.dto";
import { ProcessResponse } from "./process-reponse.interface";

/**
 * Interface générique représentant un consommateur REST pour une entité de type `T`.
 *
 * Cette interface définit les opérations CRUD standards (`Create`, `Read`, `Update`, `Delete`)
 * que tout service consommant une API REST devrait implémenter pour gérer des objets métier.
 *
 * ## Type Paramètre
 * @template T Le type de DTO (Data Transfer Object) hérité de `RootDTO`.
 *               Le DTO représente la structure des données manipulées côté client et serveur.
 *
 * ## Méthodes
 * - `create(item: Omit<T, 'id'>): Observable<T>`  
 *   Crée une nouvelle ressource à partir des données fournies (sans l'ID qui est généré côté serveur).  
 *
 * - `read(): Observable<T[]>`  
 *   Récupère la liste complète des ressources.  
 * 
 * - `read(id: RootDTO['id']): Observable<T | null>`  
 *   Récupère une ressource spécifique par son identifiant. Retourne `null` si la ressource n’existe pas.  
 * 
 * - `update(target: T, update: Partial<Omit<T, 'id'>>): Observable<T>`  
 *   Met à jour une ressource existante en appliquant les modifications fournies. L’ID ne peut pas être modifié.  
 * 
 * - `delete(target: T): Observable<T>`  
 *   Supprime la ressource spécifiée. Renvoie la ressource supprimée en confirmation.
 *
 * ## Exemple d'utilisation
 * ```ts
 * class UserService implements RestConsumer<UserDTO> {
 *   create(user: Omit<UserDTO, 'id'>): Observable<UserDTO> { ... }
 *   read(): Observable<UserDTO[]> { ... }
 *   read(id: string): Observable<UserDTO | null> { ... }
 *   update(target: UserDTO, update: Partial<Omit<UserDTO, 'id'>>): Observable<UserDTO> { ... }
 *   delete(target: UserDTO): Observable<UserDTO> { ... }
 * }
 * ```
 */
export interface RestConsumer {


  create<T extends RootDTO>(resource: string, item: Omit<T, 'id'>): Observable<ProcessResponse<T>>;

  /**
   * read all entries
   */
  read<T extends RootDTO>(resource: string): Observable<ProcessResponse<T[]>>;
  /**
   * read one by id
   * @param id UniqueId
   */
  read<T extends RootDTO>(resource: string, id: RootDTO['id']): Observable<ProcessResponse<T>>;

  update<T extends RootDTO>(resource: string, target: T, update: Partial<Omit<T, 'id'>>): Observable<ProcessResponse<T>>;

  delete<T extends RootDTO>(resource: string, target: T): Observable<ProcessResponse<T>>;

}