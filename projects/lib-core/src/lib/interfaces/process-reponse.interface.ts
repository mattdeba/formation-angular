/**
 * Représente la structure normalisée d'une réponse métier renvoyée par l'application.
 *
 * Ce type permet d'unifier les retours des appels serveur ou des opérations internes,
 * en distinguant explicitement les cas de succès et les cas d'erreur.
 *
 * ## Cas de succès
 * - `success: true`
 * - `data: T` : données attendues (objet métier, valeur primitive, etc.)
 *
 * ## Cas d'erreur
 * - `success: false`
 * - `error: string` : code d'erreur applicatif permettant d'identifier la cause
 *   (peut être mappé à un `ApplicationError` ou à un message utilisateur).
 *
 * ## Exemple d'utilisation
 * ```ts
 * function getUser(): Observable<ProcessResponse<User>> { ... }
 *
 * service.getUser().subscribe(response => {
 *   if (response.success) {
 *     console.log("Utilisateur chargé :", response.data);
 *   } else {
 *     console.error("Erreur :", response.error);
 *   }
 * });
 * ```
 *
 * @typeParam T Type des données retournées en cas de succès.
 */
export type ProcessResponse<T> = {
    success: true;
    data: T;
} | {
    success: false;
    error: string;
};
