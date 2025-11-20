import { computed, effect, inject, signal, Signal } from "@angular/core";
import { ProcessResponse } from "../interfaces/process-reponse.interface";
import { ReactiveService } from "../interfaces/reactive-service.interfaces";
import { RootDTO } from "../interfaces/root.dto";
import { DEFAULT_REST_SERVICE } from "../tokens";

/**
 * Représente un service applicatif réactif fournissant une collection
 * de données manipulées sous forme de signaux Angular.
 *
 * Cette classe abstraite sert de base pour créer des services métier
 * exposant une collection de DTO ainsi qu'un mécanisme standard de mutation.
 *
 * @typeParam DTO - Type de données manipulé, étendant {@link RootDTO}.
 *
 * @remarks
 * - La collection interne est maintenue via un `signal`.
 * - Une version dérivée en lecture seule est exposée via `computed`.
 * - Un `effect` log automatiquement les mutations effectuées sur la collection.
 *
 * @example
 * ```ts
 * export class UserService extends FeatureService<UserDTO> {
 *   loadUsers() {
 *     this.rest.read().subscribe(users => this.mutate(users));
 *   }
 * }
 * ```
 */
export abstract class FeatureService<DTO extends RootDTO> implements ReactiveService<DTO> {

    protected rest = inject(DEFAULT_REST_SERVICE);

    private _collection = signal<DTO[]>([]);
    collection: Signal<DTO[]> = computed(() => this._collection());

    constructor() {
        effect(() => {
            console.log('Mutation from', this, this.collection())
        })
    }

    mutate(value: DTO | DTO[]): ProcessResponse<DTO | DTO[]> {
        if (Array.isArray(value)) {
            this._collection.set(value);
        } else {
            this._collection.update(data => [value, ...data])
        }
        return {
            success: true,
            data: this.collection()
        }
    }

    remove(value: DTO): ProcessResponse<DTO[]> {
        this._collection.update(data => data.filter(p => p.id !== value.id))
        return {
            success: true,
            data: this.collection()
        }
    }

    find(predicate: (item: DTO) => boolean): DTO | undefined {
        return this.collection().find(predicate);
    }

    defer(callback: () => void, delayMS = 0) {
        setTimeout(callback, delayMS);
    }

}