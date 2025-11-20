import { HttpErrorResponse } from "@angular/common/http";
import { ApplicationError } from "./application.error";
import { ProcessResponse } from "../interfaces/process-reponse.interface";

/**
 * Convertit une erreur HTTP Angular (`HttpErrorResponse`) en un objet `ProcessResponse`
 * représentant une erreur applicative normalisée.
 *
 * Cette fonction permet de mapper un code HTTP reçu depuis le backend
 * vers un code d’erreur métier défini dans `ApplicationError`, afin
 * d’unifier la façon dont les erreurs sont manipulées au sein de l'application.
 *
 * ## Fonctionnement
 * - Analyse le `status` de l'objet `HttpErrorResponse`
 * - Associe le code HTTP à un `ApplicationError` défini dans l'enum correspondante
 * - Retourne un `ProcessResponse` de la forme :
 *   ```ts
 *   {
 *     success: false,
 *     error: ApplicationError
 *   }
 *   ```
 *
 * ## Statuts pris en charge
 * | Code HTTP | ApplicationError                 |
 * |-----------|----------------------------------|
 * | 400       | BAD_REQUEST                      |
 * | 401       | AUTHENTICATION_FAILED            |
 * | 403       | AUTHORIZATION_DENIED             |
 * | 404       | RESOURCE_NOT_FOUND               |
 * | 409       | CONFLICT                         |
 * | 503       | SERVICE_UNAVAILABLE              |
 * | 0         | TIMEOUT                          |
 * | Autres    | INTERNAL_SERVER_ERROR            |
 *
 * ## Exemple d'utilisation
 * ```ts
 * catchError((error: HttpErrorResponse) =>
 *   of(toApplicationError(error))
 * )
 * ```
 *
 * @param error L'erreur HTTP émise par Angular lors d'un appel REST.
 * @returns Un `ProcessResponse` indiquant un échec et contenant un `ApplicationError`.
 */
export const toApplicationError = (error: HttpErrorResponse):ProcessResponse<never> => {
    let appError: ApplicationError;

    switch (error.status) {
        case 400:
            appError = ApplicationError.BAD_REQUEST;
            break;
        case 401:
            appError = ApplicationError.AUTHENTICATION_FAILED;
            break;
        case 403:
            appError = ApplicationError.AUTHORIZATION_DENIED;
            break;
        case 404:
            appError = ApplicationError.RESOURCE_NOT_FOUND;
            break;
        case 409:
            appError = ApplicationError.CONFLICT;
            break;
        case 503:
            appError = ApplicationError.SERVICE_UNAVAILABLE;
            break;
        case 0:
            appError = ApplicationError.TIMEOUT;
            break;
        default:
            appError = ApplicationError.INTERNAL_SERVER_ERROR;
    }

    return {
        success: false,
        error: appError
    };
}
