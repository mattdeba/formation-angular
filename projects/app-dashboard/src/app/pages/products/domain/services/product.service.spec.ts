import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ProductService } from './product.service';
import { DEFAULT_REST_SERVICE } from '@dev/lib-core';
import { ProductDTO } from '../dto/product.dto';

// -----------------------------------------------------------
// Sous-classe utilisée UNIQUEMENT pour les tests
// -----------------------------------------------------------
class TestProductService extends ProductService {
  public test_loadProductList() {
    return this.loadProductList();
  }
  public test_createProduct(p: any) {
    return this.createProduct(p);
  }
  public test_deleteProduct(p: any) {
    return this.deleteProduct(p);
  }
  public test_getProductByTitle(t: string) {
    return this.getProductByTitle(t);
  }
}

describe('ProductService (tests protected via héritage)', () => {

  let service: TestProductService;
  let restMock: any;

  const mockProducts = [
    { id: 1, title: 'Pomme' },
    { id: 2, title: 'Banane' }
  ];

  beforeEach(() => {
    restMock = {
      read: jasmine.createSpy('read'),
      create: jasmine.createSpy('create'),
      delete: jasmine.createSpy('delete'),
    };

    TestBed.configureTestingModule({
      providers: [
        { provide: DEFAULT_REST_SERVICE, useValue: restMock },
        TestProductService
      ]
    });

    service = TestBed.inject(TestProductService);
  });

  // ---------------------------------------------------------------------
  //                       loadProductList()
  // ---------------------------------------------------------------------
  it('loadProductList() → doit peupler la collection', () => {
    restMock.read.and.returnValue(of({
      success: true,
      data: mockProducts,
    }));

    service.test_loadProductList();

    expect(restMock.read).toHaveBeenCalledWith('products');
    expect(service.state.products()).toEqual(mockProducts as any);
  });

  it('loadProductList() → doit setter une erreur', () => {
    restMock.read.and.returnValue(of({
      success: false,
      error: 'Erreur API'
    }));

    service.test_loadProductList();

    expect(service.state.notification()).toBe('Erreur API');
  });

  // ---------------------------------------------------------------------
  //                       createProduct()
  // ---------------------------------------------------------------------
  it('createProduct() → doit insérer un produit', () => {
    const newProduct = { id: 3, title: 'Orange' };

    restMock.create.and.returnValue(of({
      success: true,
      data: newProduct,
    }));

    service.test_createProduct({ title: 'Orange' });

    expect(service.state.products()).toContain(newProduct as any);
  });

  it('createProduct() → doit setter une erreur', () => {
    restMock.create.and.returnValue(of({
      success: false,
      error: 'Erreur création'
    }));

    service.test_createProduct({ title: 'Erreur' });

    expect(service.state.notification()).toBe('Erreur création');
  });

  // ---------------------------------------------------------------------
  //                       deleteProduct()
  // ---------------------------------------------------------------------
  it('deleteProduct() → doit supprimer un produit', () => {
    service.mutate(mockProducts as any);
    const toDelete = mockProducts[0];

    restMock.delete.and.returnValue(of({
      success: true,
      data: toDelete,
    }));

    service.test_deleteProduct(toDelete);

    expect(service.state.products()).not.toContain(toDelete as any);
  });

  it('deleteProduct() → doit setter une erreur', () => {
    const prod = mockProducts[0];
    restMock.delete.and.returnValue(of({
      success: false,
      error: 'Erreur suppression'
    }));

    service.test_deleteProduct(prod);

    expect(service.state.notification()).toBe('Erreur suppression');
  });

  // ---------------------------------------------------------------------
  //                       getProductByTitle()
  // ---------------------------------------------------------------------
  it('getProductByTitle() → doit retourner un match', () => {
    service.mutate(mockProducts as any);

    const result = service.test_getProductByTitle('ban');

    expect(result.success).toBeTrue();
    expect(result.success && result.data).toEqual({ id: 2, title: 'Banane' } as any);
    expect(service.state.notification()).toBe('Searching for : ban');
  }); 

  it('getProductByTitle() → doit retourner une erreur si aucun match', () => {
    service.mutate(mockProducts as any);

    const result = service.test_getProductByTitle('xyz');

    expect(result.success).toBeFalse();
    expect(!result.success && result.error).toBe('Could not find any match');
  });
});
