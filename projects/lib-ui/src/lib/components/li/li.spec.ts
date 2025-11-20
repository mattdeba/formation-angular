import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Li } from './li';

describe('Li', () => {
  let component: Li;
  let fixture: ComponentFixture<Li>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Li]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Li);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
