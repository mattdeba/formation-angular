import { Routes } from '@angular/router';
import { ProductListFeature } from './domain/features/product-list/product-list.feature';
import { ProductFormFeature } from './domain/features/product-form/product-form.feature';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./products.page').then(m => m.ProductsPage),
        children: [
            {
                path: 'list',
                component: ProductListFeature
            },
            {
                path: 'create',
                component: ProductFormFeature
            },
            {
                path:'**',
                redirectTo:'list',
                pathMatch:'prefix'
            }
        ]
    }
];