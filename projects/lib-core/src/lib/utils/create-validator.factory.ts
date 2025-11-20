import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Crée un validateur fonctionnel personnalisé pour les formulaires Angular.
 *
 * Cette fonction générique permet de créer facilement un `ValidatorFn` à partir
 * d'une logique métier simple, réutilisable sur différents champs.
 *
 * ## Exemple d'utilisation
 * ```ts
 * const minLength5Validator = createValidator<string>(
 *   value => value.length >= 5,
 *   'Le texte doit contenir au moins 5 caractères'
 * );
 *
 * this.form = new FormGroup({
 *   username: new FormControl('', [minLength5Validator])
 * });
 * ```
 *
 * @template T Le type de valeur attendue par le champ de formulaire
 * @param predicate Fonction qui retourne `true` si la valeur est valide, `false` sinon
 * @param errorMessage Message d'erreur à retourner si la validation échoue
 * @returns Un `ValidatorFn` compatible avec `FormControl`, `FormGroup` ou `FormArray`
 */
export const createValidator = <T>(
  predicate: (value: T) => boolean,
  errorMessage: string
): ValidatorFn => (control: AbstractControl): ValidationErrors | null => {
  const value = control.value as T;

  // Si la valeur est vide, on considère que c'est valide
  // (laisser RequiredValidator gérer l'obligation)
  if (value === null || value === undefined || value === '') {
    return null;
  }

  // Vérifie la condition métier via le prédicat
  const isValid = predicate(value);

  // Retourne null si valide, ou un objet d'erreur si non
  return isValid ? null : { customError: errorMessage };
};
