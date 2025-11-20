import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'',
        loadComponent:() => import('./flights.page').then(m => m.FlightsPage)
    }
];