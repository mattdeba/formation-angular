/**
 * Enumération des codes d’erreur applicatifs standardisés utilisés dans l'application.
 *
 * Cette énumération permet d’unifier la gestion des erreurs côté client et
 * côté serveur, en associant chaque situation d’erreur à un identifiant lisible
 * et stable. Elle est utilisée dans les `ProcessResponse` et pour mapper
 * des erreurs HTTP ou métier vers des messages utilisateur via `ApplicationErrorMessage`.
 *
 * ## Exemple d’utilisation
 * ```ts
 * const error: ApplicationError = ApplicationError.AUTHENTICATION_FAILED;
 * const message = ApplicationErrorMessage[error];
 * console.error(message); // "Échec de l'authentification."
 * ```
 *
 * ## Codes disponibles
 * - `VALIDATION_ERROR` : Les données reçues sont invalides.
 * - `AUTHENTICATION_FAILED` : Échec de l’authentification de l’utilisateur.
 * - `AUTHORIZATION_DENIED` : L’utilisateur n’a pas les droits nécessaires.
 * - `RESOURCE_NOT_FOUND` : La ressource demandée est introuvable.
 * - `CONFLICT` : Conflit lors de l’exécution de la requête (ex : doublon).
 * - `BAD_REQUEST` : Requête mal formée ou invalide.
 * - `INTERNAL_SERVER_ERROR` : Erreur interne côté serveur.
 * - `SERVICE_UNAVAILABLE` : Service indisponible ou en maintenance.
 * - `TIMEOUT` : La requête a expiré avant de recevoir une réponse.
 */
export enum ApplicationError {
  VALIDATION_ERROR = "validation_error",
  AUTHENTICATION_FAILED = "authentication_failed",
  AUTHORIZATION_DENIED = "authorization_denied",
  RESOURCE_NOT_FOUND = "resource_not_found",
  CONFLICT = "conflict",
  BAD_REQUEST = "bad_request",
  INTERNAL_SERVER_ERROR = "internal_server_error",
  SERVICE_UNAVAILABLE = "service_unavailable",
  TIMEOUT = "timeout"
}