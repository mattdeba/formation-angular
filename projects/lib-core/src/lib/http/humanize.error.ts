import { ApplicationError } from "./application.error";
/**
 * Dictionnaire associant chaque code d’erreur applicatif (`ApplicationError`)
 * à un message lisible destiné à l'affichage ou au journal applicatif.
 *
 * Ce mapping permet de séparer la logique technique (codes d’erreurs)
 * de la présentation (messages utilisateur). Il est particulièrement utile
 * pour :
 * - afficher des notifications ou alertes en cas d’erreur,
 * - centraliser et harmoniser les messages dans l’application,
 * - faciliter la localisation ou personnalisation des messages.
 *
 * ## Exemple d'utilisation
 * ```ts
 * const errorMessage = ApplicationErrorMessage[response.error];
 * this.toastService.error(errorMessage);
 * ```
 *
 * ## Structure
 * Chaque clé correspond à une valeur définie dans `ApplicationError`,
 * et la valeur est une chaîne de caractères décrivant l’erreur.
 *
 * @see ApplicationError
 */
export const HumanizeErrorMessage: Record<ApplicationError, string> = {
  [ApplicationError.VALIDATION_ERROR]: "Données invalides.",
  [ApplicationError.AUTHENTICATION_FAILED]: "Échec de l'authentification.",
  [ApplicationError.AUTHORIZATION_DENIED]: "Accès refusé.",
  [ApplicationError.RESOURCE_NOT_FOUND]: "Ressource introuvable.",
  [ApplicationError.CONFLICT]: "Conflit lors de la requête.",
  [ApplicationError.BAD_REQUEST]: "Requête invalide.",
  [ApplicationError.INTERNAL_SERVER_ERROR]: "Erreur interne du serveur.",
  [ApplicationError.SERVICE_UNAVAILABLE]: "Service indisponible.",
  [ApplicationError.TIMEOUT]: "La requête a expiré."
};