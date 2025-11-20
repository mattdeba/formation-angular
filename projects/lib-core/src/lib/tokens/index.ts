import { InjectionToken } from "@angular/core"
import { RestConsumer } from "../interfaces/rest-consumer.interface"
/**
 * Token d'injection Angular pour un service REST par défaut.
 *
 * Ce `InjectionToken` permet d'injecter un service implémentant `RestConsumer<any>`
 * dans les composants ou services qui ont besoin d'un consommateur REST générique
 * sans connaître le type exact de la ressource.
 *
 * ## Usage
 * ```ts
 * @Injectable({ providedIn: 'root' })
 * export class MyService {
 *   constructor(@Inject(DEFAULT_REST_SERVICE) private restService: RestConsumer) {}
 *
 *   getData() {
 *     return this.restService.read();
 *   }
 * }
 * ```
 *
 * ## Remarques
 * - Utiliser ce token est pratique pour fournir une implémentation par défaut de
 *   `RestConsumer` lorsque le type spécifique n’est pas connu à l’avance.
 * - Vous pouvez créer d'autres `InjectionToken` typés pour des types spécifiques,
 *   afin de bénéficier de l’inférence TypeScript.
 * - La chaîne `'DEFAULT_REST_SERVICE'` passée au constructeur sert uniquement
 *   de nom lisible pour le token dans les messages d'erreur ou pour le debug.
 */
export const DEFAULT_REST_SERVICE = new InjectionToken<RestConsumer>('DEFAULT_REST_SERVICE');

export const REST_ENDPOINT = new InjectionToken<string>('REST_ENDPOINT');