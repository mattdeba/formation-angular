import { catchError, map, of, OperatorFunction } from "rxjs";
import { toApplicationError } from "./to-application-error.mapper";
import { HttpErrorResponse } from "@angular/common/http";
import { ProcessResponse } from "../interfaces/process-reponse.interface";

/**
 * Convertit un flux de données brutes en un `ProcessResponse<T>` unifié.
 *
 * Cette fonction agit comme un opérateur RxJS destiné à envelopper automatiquement
 * la réponse retournée par une API ou une opération asynchrone.
 *
 * ## Fonctionnement
 * - En cas de succès :
 *   - La valeur émise par l'observable est transformée en :
 *     ```ts
 *     { success: true, data: T }
 *     ```
 * - En cas d’erreur HTTP :
 *   - L’erreur est interceptée et convertie via `toApplicationError`,
 *   - Le flux renvoie alors :
 *     ```ts
 *     { success: false, error: string }
 *     ```
 *   - Le flux **ne se termine pas en erreur**, ce qui simplifie la gestion côté composant.
 *
 * ## Exemple d’utilisation
 * ```ts
 * this.apiService.getUser(id).pipe(
 *   toProcessResponse<User>()
 * ).subscribe(response => {
 *   if (response.success) {
 *     console.log(response.data);
 *   } else {
 *     console.warn("Erreur :", response.error);
 *   }
 * });
 * ```
 *
 * @typeParam T Le type de la donnée attendue en cas de succès.
 * @returns Un opérateur RxJS qui enveloppe la réponse dans un `ProcessResponse<T>`.
 */
export const toProcessResponse = <T>(): OperatorFunction<T, ProcessResponse<T>> =>
  (source$) =>
    source$.pipe(
      map((data) => ({
        success: true,
        data
      }) as ProcessResponse<T>),
      catchError((err: HttpErrorResponse) =>
        of(toApplicationError(err) as ProcessResponse<T>)
      )
    );
