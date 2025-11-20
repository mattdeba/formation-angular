import { inject, Injectable } from "@angular/core";
import { RestConsumer } from "../interfaces/rest-consumer.interface";
import { AsyncSubject, catchError, map, Observable, of } from "rxjs";
import { ProcessResponse } from "../interfaces/process-reponse.interface";
import { RootDTO } from "../interfaces/root.dto";
import { HttpClient } from "@angular/common/http";
import { REST_ENDPOINT } from "../tokens";
import { toApplicationError } from "../http/to-application-error.mapper";
import { toProcessResponse } from "../http/to-process-response.mapper";

@Injectable({
    providedIn: 'root'
})
export class RestService implements RestConsumer {

    protected http = inject(HttpClient);
    protected endpoint = inject(REST_ENDPOINT);

    constructor() {
        setTimeout(() => {
            if (!this.endpoint) {
                throw ' You must provide "REST_ENDPOINT" in your application configuration. ';
            }
        }, 0);
    }

    create<T extends RootDTO>(resource: string, item: Omit<T, "id">): Observable<ProcessResponse<T>> {
        const result$ = new AsyncSubject<ProcessResponse<T>>();

        const sub$ = this.http
            .post<T>(`${this.endpoint}/${resource}`, item)
            .pipe(
                toProcessResponse()
            ).subscribe(
                response => {
                    result$.next(response);
                    result$.complete();
                    sub$.unsubscribe();
                }
            );

        return result$.asObservable();
    }

    read<T extends RootDTO>(resource: string): Observable<ProcessResponse<T[]>>;
    read<T extends RootDTO>(resource: string, id: RootDTO["id"]): Observable<ProcessResponse<T>>;
    read<T extends RootDTO>(resource: string, id?: RootDTO["id"]): Observable<ProcessResponse<T[] | T>> {
        const result$ = new AsyncSubject<ProcessResponse<T[] | T>>();

        const url = id ? `${this.endpoint}/${resource}/${id}` : `${this.endpoint}/${resource}`;

        const sub$ = this.http
            .get<T|T[]>(url)
            .pipe(
                toProcessResponse()
            ).subscribe(
                response => {
                    result$.next(response);
                    result$.complete();
                    sub$.unsubscribe();
                }
            );

        return result$.asObservable();
    }
    update<T extends RootDTO>(resource: string, target: T, update: Partial<Omit<T, "id">>): Observable<ProcessResponse<T>> {
        const result$ = new AsyncSubject<ProcessResponse<T>>();

        const sub$ = this.http
            .put<T>(`${this.endpoint}/${resource}/${target.id}`, update)
            .pipe(
                toProcessResponse()
            ).subscribe(
                response => {
                    result$.next(response);
                    result$.complete();
                    sub$.unsubscribe();
                }
            );

        return result$.asObservable();
    }

    delete<T extends RootDTO>(resource: string, target: T): Observable<ProcessResponse<T>> {
        const result$ = new AsyncSubject<ProcessResponse<T>>();

        const sub$ = this.http
            .delete<T>(`${this.endpoint}/${resource}/${target.id}`)
            .pipe(
                toProcessResponse()
            ).subscribe(
                response => {
                    result$.next(response);
                    result$.complete();
                    sub$.unsubscribe();
                }
            );

        return result$.asObservable();
    }

}