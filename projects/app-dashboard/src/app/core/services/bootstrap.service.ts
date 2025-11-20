import { inject, Injectable } from "@angular/core";
import { RouterEventManager } from "../../routes/manager/router-event.manager";


@Injectable({
    providedIn: 'root'
})
export class BootstrapService {

    protected router = inject(RouterEventManager);

    constructor() {
        console.log('BootStrap Service Started')
    }

}