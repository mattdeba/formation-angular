import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductFormFeature } from './product-form.feature';

describe('ProductFormFeature', () => {
  let component: ProductFormFeature;
  let fixture: ComponentFixture<ProductFormFeature>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductFormFeature]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductFormFeature);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
