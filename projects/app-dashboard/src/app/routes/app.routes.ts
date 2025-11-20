import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'home',
        loadComponent: () => import('../pages/home/home.page').then(m => m.HomePage),
    },
    {
        path: 'flights',
        loadChildren: () => import('../pages/flights/flights.routes').then( m => m.routes )
    },
    {
        path: 'products',
        loadChildren: () => import('../pages/products/products.routes').then( m => m.routes )
    },
    {
        path:'**',
        redirectTo:'home',
        pathMatch:'full'
    }
];
