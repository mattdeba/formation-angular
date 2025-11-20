import { Component, inject } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { UIButton, UILi, UIUl } from '@dev/lib-ui';

@Component({
  selector: 'app-product-list',
  imports: [ UILi, UIUl, UIButton ],
  templateUrl: './product-list.feature.html',
  styleUrl: './product-list.feature.scss',
})
export class ProductListFeature {
  productService = inject(ProductService)
}
