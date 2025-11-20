
import { Injectable, Signal, signal } from "@angular/core";
import { FeatureService, ProcessResponse } from "@dev/lib-core";
import { CreationProductDTO, ProductDTO } from "../dto/product.dto";
import { ViewModel } from "./view-model.interface";

interface ProductState {
    products: Signal<ProductDTO[]>;
    notification: Signal<string>;
}

type ProductEvent =
    | { type: 'CREATE'; payload: CreationProductDTO }
    | { type: 'DELETE'; payload: ProductDTO }
    | { type: 'SEARCH'; payload: string }; 

@Injectable({
    providedIn: 'root'
})
export class ProductService extends FeatureService<ProductDTO> implements ViewModel<ProductState, ProductEvent> {

    protected notification = signal('');

    constructor() {
        super();
        this.defer(() => this.loadProductList());
    }

    /**Public View API */

    state: ProductState = {
        products: this.collection,
        notification: this.notification.asReadonly(),
    };


    trigger(event: ProductEvent): void {
        switch (event.type) {
            case 'CREATE':
                this.createProduct(event.payload);
                break;
            case 'DELETE':
                this.deleteProduct(event.payload);
                break;
            case 'SEARCH':
                this.getProductByTitle(event.payload);
                break;
        }
    }

    /**Internal Logic */
    /**
     * Charger la liste des produits
     */
    protected loadProductList(): void {
        this.rest.read<ProductDTO>('products').subscribe(process => {
            if (process.success) this.mutate(process.data);
            if (!process.success) this.notification.set(process.error);
        })
    }

    /**
     * Retourne un produit specifique de la liste en mémoire
     */
    protected getProductByTitle(title: ProductDTO['title']): ProcessResponse<ProductDTO> {
        this.notification.set('Searching for : ' + title);

        const product = this.find(p => p.title.toLocaleLowerCase().includes(title.toLocaleLowerCase()));

        return product ?
            { success: true, data: product }
            :
            { success: false, error: 'Could not find any match' }
    }

    /**
     * Creer un produit et l'insere dans la liste diponible
     */
    protected createProduct(description: CreationProductDTO) {
        this.rest.create<ProductDTO>('products', description).subscribe(process => {
            if (process.success) this.mutate(process.data);
            if (!process.success) this.notification.set(process.error);
        })
    }

    /**
     * Supprime un produit
     */
    protected deleteProduct(product: ProductDTO) {
        this.rest.delete<ProductDTO>('products', product).subscribe(process => {
            if (process.success) this.remove(product);
            if (!process.success) this.notification.set(process.error);
        })
    }

}

