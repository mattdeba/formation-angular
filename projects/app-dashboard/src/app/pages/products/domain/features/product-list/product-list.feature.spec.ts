import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';

import { ProductListFeature } from './product-list.feature';
import { ProductService } from '../../services/product.service';

// ---------- MOCK SERVICE ----------
class MockProductService {
  productsSig = signal([
    { id: 1, title: 'Apple' },
    { id: 2, title: 'Banana' },
  ]);

  notificationSig = signal('Bienvenue !');

  state = {
    products: this.productsSig,
    notification: this.notificationSig,
  };

  trigger = jasmine.createSpy('trigger');
}

// ---------- TEST SUITE ----------
describe('ProductListFeature', () => {
  let fixture: ComponentFixture<ProductListFeature>;
  let component: ProductListFeature;
  let mockService: MockProductService;

  beforeEach(async () => {
    mockService = new MockProductService();

    await TestBed.configureTestingModule({
      imports: [ProductListFeature],
      providers: [
        { provide: ProductService, useValue: mockService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductListFeature);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // ----------- TEST 1 : RENDU DES PRODUITS -------------
  it('devrait afficher la liste des produits', () => {
    const items = fixture.debugElement.queryAll(By.css('li'));
    expect(items.length).toBe(2);
    expect(items[0].nativeElement.textContent).toContain('Apple');
    expect(items[1].nativeElement.textContent).toContain('Banana');
  });

  // ----------- TEST 2 : AFFICHAGE NOTIFICATION -------------
  it('devrait afficher la notification', () => {
    const notif = fixture.debugElement.query(By.css('h3')).nativeElement;
    expect(notif.textContent.trim()).toBe('Bienvenue !');
  });

  // ----------- TEST 3 : CLICK DELETE APPELLE SERVICE -------------
  it('devrait appeler trigger(DELETE) quand on clique sur Delete', () => {
    const deleteButtons = fixture.debugElement.queryAll(By.css('button'));

    deleteButtons[0].triggerEventHandler('click', null);

    expect(mockService.trigger).toHaveBeenCalledWith({
      type: 'DELETE',
      payload: { id: 1, title: 'Apple' }
    });
  });
});
