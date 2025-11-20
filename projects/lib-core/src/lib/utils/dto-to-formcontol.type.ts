import { FormControl } from '@angular/forms';
import { RootDTO } from '../interfaces/root.dto';

/**
 * Type utilitaire qui transforme un DTO en objet de FormControls.
 *
 * Chaque propriété du DTO devient un FormControl typé avec le type de la propriété.
 *
 * @template T Le type du DTO à mapper
 *
 * @example
 * interface UserDTO {
 *   id: string;
 *   name: string;
 *   email: string;
 * }
 * 
 * type UserFormControls = DtoToFormControls<UserDTO>;
 * // Equivalent à :
 * // {
 * //   id: FormControl<string>;
 * //   name: FormControl<string>;
 * //   email: FormControl<string>;
 * // }
 */
export type DtoToFormControls<T extends RootDTO> = {
  [K in keyof T]: FormControl<T[K]>;
};

